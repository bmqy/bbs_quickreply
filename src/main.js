import * as ElementPlusIconsVue from '@element-plus/icons-vue';
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';
import zhCn from 'element-plus/dist/locale/zh-cn.mjs';
import { createApp } from 'vue';
import AI from './Ai.vue';
import Api from './api';
import App from './App.vue';
import Login from './Login.vue';
import Set from './Set.vue';
import './styles/element-plus-override.css';
import Util from './util';

const app = createApp(App);

// 全局注册所有Element Plus图标组件
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component);
}

app.component('app-set-ai', AI);
app.component('app-set', Set);
app.component('app-login', Login);
app.use(ElementPlus, {
    locale: zhCn,
    size: 'default'
});
app.use(Util);
app.use(Api);

app.mount(
    (()=>{
        const safeInsertBefore = (parent, node, beforeNode = null, logName = '') => {
            if (!parent || !node) {
                return false;
            }
            try {
                parent.insertBefore(node, beforeNode || null);
                return true;
            } catch (err) {
                console.warn(`[BBS QuickReply] 挂载失败: ${logName}`, err);
                return false;
            }
        };

        // discuz
        const $fastposteditor = document.querySelector('#fastposteditor');
        const $postbox = document.querySelector('#postbox');
        const $appRoot = document.createElement('div');
        if ($fastposteditor) {
            safeInsertBefore($fastposteditor, $appRoot, $fastposteditor.childNodes[0], '#fastposteditor');
        }
        if ($postbox) {
            $appRoot.style.paddingTop = '15px';
            safeInsertBefore($postbox, $appRoot, $postbox.childNodes[4], '#postbox');
        }
        // nodeseek
        const $editorBody = document.querySelector('.comment-container');
        if ($editorBody) {
            $appRoot.style.padding = '15px 15px 0';
            $editorBody.appendChild($appRoot);
        }
        // Discourse（linux.do 等）
        // 新版回复框改版后，编辑区 .reply-area 只在 composer 打开后才创建，
        // 需要持续观察并把工具条挂载到 .reply-area 内部、.reply-to（话题行）下方与 .wmd-controls（输入框）上方。
        let discourseResizeObserver = null;
        let lastPanelHeight = '';
        const setPanelHeightVar = (heightPx) => {
            if (lastPanelHeight === heightPx) {
                return;
            }
            lastPanelHeight = heightPx;
            document.documentElement.style.setProperty('--bqr-panel-height', heightPx);
        };
        const updatePanelHeightVar = () => {
            const inReplyArea = Boolean($appRoot.closest('#reply-control .reply-area'));
            const height = inReplyArea ? $appRoot.offsetHeight : 0;
            setPanelHeightVar(`${height}px`);
        };
        const findDiscourseMountTarget = ($replyArea) => {
            // 优先挂在 .reply-area 内 .wmd-controls 之前：
            // 位于 .reply-to（话题行）下方、编辑区上方，并通过样式把顶部分割线移至工具条下沿，横跨全宽且不破坏分栏布局
            const $wmdControls = $replyArea.querySelector('.wmd-controls');
            if ($wmdControls && $wmdControls.parentNode && $wmdControls !== $appRoot && !$appRoot.contains($wmdControls)) {
                return { parent: $wmdControls.parentNode, anchor: $wmdControls, label: '.wmd-controls' };
            }
            // 兜底：若站点改版移除 .wmd-controls，退回到编辑器节点或底栏之前
            const fallbackSelectors = [
                '.d-editor',
                '.d-editor-container',
                '.d-editor-textarea-column',
                '.d-editor-textarea-wrapper',
                '.ProseMirror-container',
                '.ProseMirror',
                'textarea.d-editor-input',
                '.composer-footer',
                '.submit-panel',
            ];
            for (const selector of fallbackSelectors) {
                const $anchor = $replyArea.querySelector(selector);
                if ($anchor && $anchor.parentNode && $anchor !== $appRoot && !$appRoot.contains($anchor)) {
                    return { parent: $anchor.parentNode, anchor: $anchor, label: selector };
                }
            }
            return { parent: $replyArea, anchor: null, label: '.reply-area' };
        };
        const mountToReplyControl = ($rc) => {
            if (!discourseResizeObserver && typeof ResizeObserver === 'function') {
                discourseResizeObserver = new ResizeObserver(updatePanelHeightVar);
                discourseResizeObserver.observe($appRoot);
            }
            if ($appRoot.style.padding) {
                $appRoot.style.padding = '';
            }
            // 打开状态：工具条放到 .reply-area 内输入框上方，不占用编辑区高度。
            const $replyArea = $rc.querySelector('.reply-area');
            if ($replyArea) {
                const { parent: $targetParent, anchor: $anchor, label } = findDiscourseMountTarget($replyArea);
                $appRoot.classList.remove('quickReplyDiscourseOuter');
                $appRoot.classList.add('quickReplyDiscourseInner');
                if ($appRoot.parentNode === $targetParent
                    && $appRoot.nextElementSibling === ($anchor || null)) {
                    updatePanelHeightVar();
                    return;
                }
                safeInsertBefore($targetParent, $appRoot, $anchor, label);
                updatePanelHeightVar();
                return;
            }
            // 关闭/草稿状态：composer 高度为 0（或 45px 窄栏），面板挂在外层容器上（打开后会被重新挂载）
            $appRoot.classList.remove('quickReplyDiscourseInner');
            $appRoot.classList.add('quickReplyDiscourseOuter');
            if ($appRoot.parentNode !== $rc || $rc.firstElementChild !== $appRoot) {
                safeInsertBefore($rc, $appRoot, $rc.firstChild, '#reply-control');
            }
            setPanelHeightVar('0px');
        };
        let discourseRc = null;
        let discourseScheduled = false;
        const tryMountDiscourse = () => {
            const $rc = (discourseRc && discourseRc.isConnected)
                ? discourseRc
                : document.querySelector('#reply-control');
            if (!$rc) {
                discourseRc = null;
                return;
            }
            discourseRc = $rc;
            mountToReplyControl($rc);
        };
        tryMountDiscourse();
        const discourseObserver = new MutationObserver(() => {
            if (!discourseRc || !discourseRc.isConnected) {
                discourseRc = null;
            }
            if (discourseScheduled) {
                return;
            }
            discourseScheduled = true;
            requestAnimationFrame(() => {
                discourseScheduled = false;
                tryMountDiscourse();
            });
        });
        discourseObserver.observe(document.body, { childList: true, subtree: true });
        // v2ex.com
        const $replyBox = document.querySelector('#reply-box');
        if ($replyBox) {
            $appRoot.style.padding = '15px 15px 0';
            safeInsertBefore($replyBox, $appRoot, $replyBox.childNodes[2], '#reply-box');
        }
        // Flarum
        const $composerBox = document.querySelector('#composer');
        if ($composerBox) {
            const $composerInner = $composerBox.querySelector('.Composer');
            $appRoot.style.padding = '15px 15px 0';
            safeInsertBefore($composerInner, $appRoot, $composerInner && $composerInner.childNodes[2], '#composer .Composer');
        }
        // sb.sb 烧饼论坛
        const pickSbReplyPanel = () => {
            return document.querySelector('#reply.reply-panel')
                || document.querySelector('.reply-inline .reply-panel')
                || document.querySelector('.reply-panel');
        };
        const injectSbSpacingStyle = () => {
            if (document.getElementById('quickReplySbSpacing')) {
                return;
            }
            const $style = document.createElement('style');
            $style.id = 'quickReplySbSpacing';
            // 收紧快捷回帖工具栏与站点编辑器工具栏之间的间距
            $style.textContent = `
                .quickReplyBoxSb .el-form,
                .quickReplyBoxSb .el-form-item {
                    margin: 0 !important;
                    padding: 0 !important;
                }
                .reply-panel > .quickReplyBoxSb + form {
                    padding-top: 6px !important;
                }
            `;
            document.head.appendChild($style);
        };
        const mountToSbReplyPanel = ($panel) => {
            if (!$panel || $panel.querySelector('.reply-login-box')) {
                return false;
            }
            const $head = $panel.querySelector('.reply-panel-head');
            $appRoot.classList.add('quickReplyBoxSb');
            $appRoot.style.padding = '10px 16px 0';
            injectSbSpacingStyle();
            return safeInsertBefore($panel, $appRoot, $head ? $head.nextSibling : $panel.firstChild, '.reply-panel');
        };
        if (location.host.indexOf('sb.sb') > -1) {
            let mountedPanel = null;
            let scheduled = false;
            const tryMountSb = () => {
                if (mountedPanel && mountedPanel.contains($appRoot)) {
                    return;
                }
                const $panel = pickSbReplyPanel();
                if (!$panel) {
                    return;
                }
                if (mountToSbReplyPanel($panel)) {
                    mountedPanel = $panel;
                }
            };
            tryMountSb();
            new MutationObserver(() => {
                if (scheduled) {
                    return;
                }
                scheduled = true;
                requestAnimationFrame(() => {
                    scheduled = false;
                    tryMountSb();
                });
            }).observe(document.body, { childList: true, subtree: true });
        }
        return $appRoot;
    })()
);
