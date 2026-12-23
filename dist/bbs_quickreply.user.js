// ==UserScript==
// @name         论坛快捷回帖
// @namespace    bmqy.net
// @version      4.1.6
// @author       bmqy
// @description  使用自定义内容或本扩展预定义的回帖内容，快捷回复支持的论坛的发帖！
// @license      ISC
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAA4RpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTM4IDc5LjE1OTgyNCwgMjAxNi8wOS8xNC0wMTowOTowMSAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iIHhtbG5zOnN0UmVmPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VSZWYjIiB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iIHhtcE1NOk9yaWdpbmFsRG9jdW1lbnRJRD0ieG1wLmRpZDo1NjY1Njk3Ni1hNmQ2LWQ1NDAtYTBlZC0yOTc4MzRkMTk3N2EiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6RUMzMzI0MjVFQUFBMTFFNzg2NzE4QUI1NzM0QThGNTciIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6RUMzMzI0MjRFQUFBMTFFNzg2NzE4QUI1NzM0QThGNTciIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIDIwMTcgKFdpbmRvd3MpIj4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6M2NjNjZkNGUtYzdhMC0wNTQwLWFiODEtZjJmYzJiMmM5MTE3IiBzdFJlZjpkb2N1bWVudElEPSJhZG9iZTpkb2NpZDpwaG90b3Nob3A6YzNjZGU3YmUtZWFhYS0xMWU3LTllYTUtYTJlMzRjY2Y4N2EyIi8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBtZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+6Z3FfgAACS1JREFUeNrkWwtMV1UYPyA+UBJ84fvJw3yRQgoiKjqblqWu16ZpaTVzWVsUtVorazKd09aLmWnWZlauh5k6sxZWA0FKFCEVEXyBLQ0V1CRQpO/D39XT2b3//7nnD/jg237zfy73nnu+75zzfb/vO1e/2tpa0ZTFXzRxafIGCLgZBpmbmyvKy8t1b28ZEhJSNXToUL272Qfc6IiPj9dVfj5hWGxsrHbfAYZWblS5cOGCzm1PEuYQVgcGBnq8MSMjo+7fhISEawaYN2+eyM7Ovlm38iTCB4QlhH+NfIA3q93AMorwJXTZovMAz/ytEgWiCd8QbiMUE/5oSmFwAOFrQme0MwlnbyUD9CT0dfhbH8y8/PctbjovLS31u5EM0JwwkHA/4S3Cr4SdhLE294Zi5gdI1zh8ZbngFX4pKSn+15MIdSKEYQ+PhjIRhNbSPdVY1rJ0g8OLUa7nEY7pvLiqqkpMmTJFhIaG1jSWAdjS4YRIAjOaEVC2l5fnzjAFkNqtCJ/D66uyjjmdjvKpqamipKSkNjw8vMGocHtCPwJz0TGEwZjtti774dXgh98dCR85bAmWQTDuXkKFneJZWVkiJydHJCcnX2XA9WWAMMzwSEIcZrqvQT+1CGWFhGws/zIrdMOQvGybOVBgxkHe4oQVhG3yrFuK+5oMtYWygzG7d8AA7QwUPgOFef+mE/LRtuPjGwhb4Sh5FUzD+1WJgCH/4kZSUlJgWlrapfz8/Iu+ZIO8ZxPxwggYwN9wdnmGdmCG+fchF30wxd0FXHYwwB7CfYQSbtCyb0bKV5qmw7yk3yTc1cCz61Z4C0y3uZ6PlVFi7e+goKDzpvUAzqzeh+d1M7vZ0uwWN1BUGQQHKwtT4KmEI3XholUrUVNTI06dOmVUEOGUctV1ml0duZuLHlJ7H5Q/bF04d+6cmDFjRl2K79YATDGX2dxXBOq5DcoWi+sj7HumSO39UP5/viQzM9O4JPY84rgsTE1TGnGGPcntXPHB7wPY80X1VRPsSphhw7CSfeg/Dt76HLh6ro8GYIccCK4wFf96yzHYR13SMQDH9A5yJQpRwER4kB8SZhFOI2wxm/sYDtb0MOIRTuSg/AGHHGMyeMlQkLJZnlaJbIDeyt8yHV6ik9l9i4TlUcIPMMCzhNe5JEf4xKDfGCjGChY43FODsliodC3SkwH8FQ4vy3nDmUoiTCSMI3xKOAlKu4DwGXxKcyXJ8dPodwhWT56He06DKMkSr+sDTip/6w4DXXZJUtiPLHQoTz2HdHYs2GUCDH8R979ro4AlXzC11xgDr9xJUjvWM4tBfTwxMTEeytYCZRopqyrsR5h99LcpX/HsbYYX3yG9Rwb7nVc0V4QnRyn3eUzxbXVC+tbpLW8B9qjHpXYH7B83Mgwe9wTaQXCGv4NcTQZXT/PgPBcRxvtggIMga/JKDtfxAWU2YWW4gQHKUJxsQ/iOMBe/LRmFkpcnecmHVP2Y4vT8bSpIjkXR35T2veDeV6lnZGSkWLZsmVN/d0ph70WHmRwCB1vqQYnxBqvPEn73bl1HqBogy+ZBdiobEU9bFxYWipUrV9r11RJkaj9+P+bwzq4IZzlenHOsD9tgu9KOUvIHRwPsB2uT42oBBrMG6MxGsJHBqARx8SIYcBIe0KuEt63ihY087IMB8hBZLOmLPMerAY7KWRXC2grQWVbsAUKqg5d+kPAPVlELDxxiI4hQD8JycaUUXqXs4U0Ie6ZyCLoIyRkP1DFAtQ3RGIlrvAWWQlHVCUwgvAwWZlVzKxwG9w7hCZS49kH5VeiT4/ds8IHReLeJnLVhsfG69QCmqjOldjRWwnl4Z57lN+DwMlAmmwolFkuMrMShOMrkp6dEmycg55gNujxcorJnhIsDDxtCNNlbRLOr7e1W2F+YNGCBwSZg9kYjyZmJcCdnXVul36UgQUnwI5ukv43B4JZiwDKPHy3MT6/Us36OKp11VkARCJGldAiY3RHFy273MoAt8Pjfo6Dpj/x9OZzf38jehoM9FsPYasgMA7kxIUSnJBbYBav1hLcVcNpm/8QZDGAP8n+u1/OJzk+EZwj3ICT9LK2OfAxWlTZSAcStlCqVKz9sW69bwG75xBkOYjqWdRflOqfJ88DbJ6LOF+XQxzQfCJGaWI3SNUCWTSkqxGAQaxyuP4Qy20hUndYJ5wo0FzZaGxohQ2kPUvty4tsFCCXWeR77g34eUlUn2YUwp7IwXo5Pa/bRHzF8p4EB8hHaW6DdB5Fpr7cVcFSptDYz3IsH5JcZir8PfOCQ4rwDwVi9boFLcGIe94+GXLJZhiYyzvC58zYTEKdjAJZ0m2JHM4NBbK4HA7Tz4dldNltKywC5SIZkQtTbYAD7PCQ8bgqtpqKG12BdAxSDzsoPmuTox4VzFVdXNvnwbHelXalrgHLdhEJD1vugABtwteGzATY8okjXAALFy/ogRKuwFdxKOQorZYbvTbZJgzf4YoBIQ4fEucBrQv+cgfftWiRdaQbv6wTlFym1Cy7ObtMhQnIcL5dYIBOicHRksg34zOA9DFAolafdwHq897DLfc5EbQS2aYyNw2ZqvADESNsAx0AmoqUVM8zQAAKUNwtp7iisiGwUXHZr9tESkzAAfcSg3dXLcwuRmQo3BqhBOIxWCNFKH5zaUWCt5v2dEYJjsCUGQGHdz9srofxi3YqQXULxuA0hqhH1LwFQrj+W8nC0exqywB/hB3I8vVAnr5e/z4uAZ82vB4U7imsfVY5Fv6xwkEFflSiCFKDW8IsO/9AxQCFIkUWCWqN+94LLAfphKUciuRmB330MjfcnYvpOVKcOwADVbpec7lKSWeBc5AobPDwXAoWjUPcbgtkNNlC2Wprd7VC6GEbwec/pCJ8FzBHXzvh4iX4lrhx8rkZ9rwUUjsMMR6BtctJ7ErO7Cz5oPwxQ2RBORzevT1E8KT87H6UtywDtDcZQA+V4q2VidguVPKTBxM0J7BLs16eU6+wcu7jMzooRXtORrx/EVmt0cWOAWsw2f8nBHzF003zG+gJ8B1DkkuU1jgEqK7W3F/sD/miSj8r4mKwXyIr1VUkJQmc6GF5jfkWqHzOhr5/1YXFeXp6oqKgw6asHuDgXP60jsRv+/+QHBweLqKgo8Z8AAwDLxAqw4SNMdgAAAABJRU5ErkJggg==
// @homepage     https://github.com/bmqy/bbs_quickreply#readme
// @homepageURL  https://github.com/bmqy/bbs_quickreply#readme
// @source       https://github.com/bmqy/bbs_quickreply.git
// @supportURL   https://github.com/bmqy/bbs_quickreply/issues
// @match        *://*/thread*.*
// @match        *://*/forum.php?mod==viewthread*
// @match        *://*/forum.php?mod=viewthread*
// @match        *://*/forum/forum.php?mod=viewthread*
// @match        *://*/forum/thread*
// @match        *://*/bbs/forum.php?mod=viewthread*
// @match        *://*/bbs/thread*.*
// @match        *://*/forum.php?mod=post*
// @match        *://www.nodeseek.com/post*
// @match        *://linux.do/*
// @match        *://meta.appinn.net/*
// @match        *://www.v2ex.com/t/*
// @match        *://discuss.flarum.org/*
// @match        *://www.nodeloc.com/*
// @match        *://sb.sb/t/*
// @require      https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js
// @require      data:application/javascript,%3Bwindow.Vue%3DVue%3B
// @require      https://cdn.jsdelivr.net/npm/element-plus@2.9.7/dist/index.full.min.js
// @require      https://cdn.jsdelivr.net/npm/@element-plus/icons-vue@2.3.1/dist/index.iife.min.js
// @resource     element-plus/dist/index.css  https://cdn.jsdelivr.net/npm/element-plus@2.9.7/dist/index.css
// @connect      quickreply.bmqy.net
// @connect      generativelanguage.googleapis.com
// @connect      dashscope.aliyuncs.com
// @connect      api.moonshot.cn
// @connect      api.openai.com
// @connect      api.deepseek.com
// @connect      api.x.ai
// @connect      dav.jianguoyun.com
// @connect      ogi.teracloud.jp
// @connect      *
// @grant        GM_download
// @grant        GM_getResourceText
// @grant        GM_getValue
// @grant        GM_info
// @grant        GM_listValues
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @run-at       document-end
// ==/UserScript==

(e=>{const t=document.createElement("style");t.dataset.source="vite-plugin-monkey",t.textContent=e,document.head.append(t)})(' @charset "UTF-8";.setAIBox[data-v-99b287bf]{width:100%}.box-card[data-v-99b287bf]{border:none}.box-card .el-card__header[data-v-99b287bf]{padding:0;margin:0;border:none}.box-card .el-card__body[data-v-99b287bf]{padding:0}.tab-content[data-v-99b287bf]{padding:20px}.form-tips[data-v-99b287bf]{margin-bottom:20px}.required-star[data-v-99b287bf]{color:#f56c6c;font-weight:700}.setAIBox .el-input__inner{margin-bottom:0;background-color:transparent;border:0;outline:none}.setAIBox .el-tabs__content{padding:0}.setAIBox .el-tabs--border-card{border:none;box-shadow:none}.setAIBox .el-tabs--border-card>.el-tabs__header{background-color:#f5f7fa;border:1px solid #e4e7ed;border-bottom:none;margin:0}.setAIBox .el-tabs--border-card>.el-tabs__content{border:1px solid #e4e7ed;border-top:none}.setAIBox .el-form--label-top .el-form-item__label{padding:0 0 8px}@media (max-width: 768px){.tab-content[data-v-99b287bf]{padding:15px 10px}.form-tips[data-v-99b287bf]{margin-bottom:15px}.setAIBox .el-tabs__item{padding:0 10px!important}.setAIBox .el-form-item{margin-bottom:18px}.setAIBox .el-input__wrapper{width:100%}.setAIBox .el-form-item__label{line-height:1.5;margin-bottom:4px;font-weight:500}.setAIBox .el-form-item__content{width:100%}}.quickReplyBox[data-v-9b3e4bc3]{position:relative}.quickReplyBox .el-form[data-v-9b3e4bc3]{text-align:left}.quickReplyBox .reply-form-inline .el-form-item[data-v-9b3e4bc3]{margin-bottom:15px}.el-dialog__footer a{text-decoration:none}.el-tabs__nav-next,.el-tabs__nav-prev{height:44px;display:flex;justify-content:center;align-items:center}.el-dialog{display:flex;flex-direction:column;margin:0!important;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);max-height:calc(100% - 30px);max-width:1300px}.el-dialog__header{margin-right:0!important}.el-dialog__body{flex:1;overflow:auto;padding:0}.quickReplyBox .el-input__inner{margin-bottom:0;background-color:transparent;border:0;outline:none}@media screen and (min-width: 40rem){#reply-control.open:not(.draft):not(.saving):not(.fullscreen){height:calc(var(--composer-height, 255px) + var(--bqr-panel-height, 0px))!important}}#reply-control .reply-area>.reply-to:has(+ .quickReplyDiscourseInner){border-bottom:0!important;padding-bottom:4px}#reply-control .quickReplyDiscourseInner{flex:0 0 auto;padding:4px 16px 8px;border-bottom:1px solid var(--content-border-color, #e9e9e9)}#reply-control .quickReplyDiscourseInner .reply-form-inline{display:flex;flex-wrap:wrap;align-items:center;row-gap:6px}#reply-control .quickReplyDiscourseInner .reply-form-inline .el-form-item{margin-bottom:0}#reply-control>.quickReplyDiscourseOuter{display:none}.app-dialog-foot[data-v-9b3e4bc3]{color:#909399;font-size:14px}.quickReplyBoxTitle[data-v-9b3e4bc3]{margin-right:10px;font-weight:700;color:red}.el-form-item--mini.el-form-item[data-v-9b3e4bc3],.el-form-item--small.el-form-item[data-v-9b3e4bc3]{margin-bottom:10px}.el-select[data-v-9b3e4bc3]{width:300px}.quickAddBtnGroup{gap:8px;align-items:center;flex-wrap:wrap;margin-top:8px}.quickAddBtnGroup button{padding:6px 14px!important;font-size:12px!important;cursor:pointer!important;border:none!important;border-radius:3px!important;line-height:1.5!important;white-space:nowrap!important;transition:all .2s ease!important;display:inline-flex!important;align-items:center!important;gap:4px!important;font-weight:500!important}.quickAddBtn{background-color:#409eff!important;color:#fff!important}.quickAddBtn:hover{background-color:#66b1ff!important;color:#fff!important;opacity:.95!important}.quickAddShareBtn{background-color:#67c23a!important;color:#fff!important}.quickAddShareBtn:hover{background-color:#85ce61!important;color:#fff!important;opacity:.95!important}.margin-left{margin-left:15px}.login-tabs{margin-bottom:20px}.form-tip{margin-top:5px}.el-dialog__footer{background-color:#fff}.card-header[data-v-a7c82856]{width:100%}.header-left[data-v-a7c82856]{display:flex;align-items:center;margin-bottom:10px}.header-left .login-type[data-v-a7c82856]{margin-left:10px;font-size:14px;color:#409eff}@media (min-width: 768px){.header-left[data-v-a7c82856]{margin-bottom:0}}.header-right[data-v-a7c82856]{width:100%}.header-right .button-group[data-v-a7c82856]{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-start}@media (min-width: 768px){.header-right .button-group[data-v-a7c82856]{justify-content:flex-end}}.login-container[data-v-a7c82856]{padding:20px;background-color:#f9f9f9;border-radius:5px;margin-bottom:20px}.login-container .login-header[data-v-a7c82856]{display:flex;justify-content:space-between;align-items:center;margin-bottom:15px;padding-bottom:10px;border-bottom:1px solid #ebeef5}.login-container .login-header h3[data-v-a7c82856]{margin:0;font-size:18px;color:#303133}.settings-container[data-v-a7c82856]{padding:20px}.settings-header[data-v-a7c82856]{display:flex;justify-content:space-between;align-items:center;margin-bottom:20px}.my-replies-card[data-v-a7c82856]{min-height:300px}.my-replies-card .card-title[data-v-a7c82856]{font-weight:700}.list-left[data-v-a7c82856]{padding-right:15px;display:flex;flex:1;align-items:stretch;justify-content:start}.list-number[data-v-a7c82856]{margin-right:5px;color:#909399}.list-title[data-v-a7c82856]{flex:1;font-weight:400}.list-right[data-v-a7c82856]{min-width:70px}.list-right .el-badge.item[data-v-a7c82856]{margin-right:30px}.list li[data-v-a7c82856]{margin-bottom:5px;padding-bottom:5px;font-size:13px;line-height:30px;display:flex;align-items:flex-start;justify-content:space-between;border-bottom:1px solid #ebeef5}.list li[data-v-a7c82856]:hover{background-color:#f5f5f5}.tips[data-v-a7c82856]{margin-left:50px;text-align:left;font-size:12px}.addReplyBox[data-v-a7c82856]{margin-top:15px;padding-top:10px;border-top:1px dashed #ccc}.box-card .el-card__header[data-v-a7c82856]{padding:10px 20px}.box-card .el-card__header span[data-v-a7c82856]{font-size:14px}.clearfix[data-v-a7c82856]:before,.clearfix[data-v-a7c82856]:after{display:table;content:""}.clearfix[data-v-a7c82856]:after{clear:both}.el-pagination[data-v-a7c82856]{padding:15px 5px 0}.setBox .el-input__inner{margin-bottom:0;background-color:transparent;border:0;outline:none}.setBox .el-checkbox{white-space:wrap}.text-info{color:#909399!important;font-size:13px}.el-button.is-text{padding:0;color:#409eff;background:transparent;border-color:transparent}.el-button.is-text:hover{color:#66b1ff;background-color:transparent;border-color:transparent}.el-button.is-text.is-disabled{color:#c0c4cc}.el-tag--info.el-tag--light{color:#909399;background-color:#f4f4f5;border-color:#e9e9eb}.el-form-item__label{font-weight:400}.el-button--small{padding:5px 11px;font-size:12px}.el-dialog{border-radius:4px;overflow:hidden}.el-card__body{padding:20px}.el-input__inner{line-height:normal}@media (max-width: 767px){.el-button{margin-bottom:5px;margin-right:3px}.el-button--small{padding:4px 8px;font-size:12px}.el-button-group .el-button{margin-right:0}.el-card__header{padding:10px}.el-dialog{width:90%!important;max-width:100%}.el-dialog__body{padding:15px 10px}.el-form-item{margin-bottom:15px}.el-form-item__label{padding-bottom:5px}.el-dropdown-menu{min-width:100px}.el-input__inner{height:36px}.el-tabs__item{padding:0 12px}.el-pagination{justify-content:center;padding:15px 0}.el-pagination .el-pager{margin:0 5px}.el-pagination .btn-prev,.el-pagination .btn-next{min-width:24px}}@media (max-width: 480px){.el-pagination{padding:10px 0}.el-pagination button{min-width:24px!important;margin:0 2px!important}.el-pagination .el-pager li{min-width:24px!important;margin:0 2px!important;font-size:12px}}.el-dropdown-menu{min-width:100px}.el-dropdown-menu__item{display:flex;align-items:center;line-height:1.5;padding:8px 16px}.el-dropdown-menu__item .el-icon{margin-right:8px}@media (max-width: 480px){.el-dropdown-menu{min-width:90px}.el-dropdown-menu__item{padding:6px 10px;font-size:13px}}.el-icon-upload:before{content:"\uE602";font-family:element-icons!important}.el-icon-download:before{content:"\uE606";font-family:element-icons!important}.header-right .button-group{display:flex;gap:8px!important}.header-right .button-group .el-dropdown{margin-right:0}.header-button{margin:0!important}.button-group>*{margin:0!important} ');

(function (ElementPlusIconsVue, ElementPlus, vue) {
  'use strict';

  function _interopNamespaceDefault(e) {
    const n = Object.create(null, { [Symbol.toStringTag]: { value: 'Module' } });
    if (e) {
      for (const k in e) {
        if (k !== 'default') {
          const d = Object.getOwnPropertyDescriptor(e, k);
          Object.defineProperty(n, k, d.get ? d : {
            enumerable: true,
            get: () => e[k]
          });
        }
      }
    }
    n.default = e;
    return Object.freeze(n);
  }

  const ElementPlusIconsVue__namespace = /*#__PURE__*/_interopNamespaceDefault(ElementPlusIconsVue);

  const cssLoader = (e) => {
    const t = GM_getResourceText(e), o = document.createElement("style");
    return o.innerText = t, document.head.append(o), t;
  };
  cssLoader("element-plus/dist/index.css");
  /*! Element Plus v2.9.7 */
  var zhCn = {
    name: "zh-cn",
    el: {
      breadcrumb: {
        label: "面包屑"
      },
      colorpicker: {
        confirm: "确定",
        clear: "清空",
        defaultLabel: "颜色选择器",
        description: "当前颜色 {color}，按 Enter 键选择新颜色",
        alphaLabel: "选择透明度的值"
      },
      datepicker: {
        now: "此刻",
        today: "今天",
        cancel: "取消",
        clear: "清空",
        confirm: "确定",
        dateTablePrompt: "使用方向键与 Enter 键可选择日期",
        monthTablePrompt: "使用方向键与 Enter 键可选择月份",
        yearTablePrompt: "使用方向键与 Enter 键可选择年份",
        selectedDate: "已选日期",
        selectDate: "选择日期",
        selectTime: "选择时间",
        startDate: "开始日期",
        startTime: "开始时间",
        endDate: "结束日期",
        endTime: "结束时间",
        prevYear: "前一年",
        nextYear: "后一年",
        prevMonth: "上个月",
        nextMonth: "下个月",
        year: "年",
        month1: "1 月",
        month2: "2 月",
        month3: "3 月",
        month4: "4 月",
        month5: "5 月",
        month6: "6 月",
        month7: "7 月",
        month8: "8 月",
        month9: "9 月",
        month10: "10 月",
        month11: "11 月",
        month12: "12 月",
        weeks: {
          sun: "日",
          mon: "一",
          tue: "二",
          wed: "三",
          thu: "四",
          fri: "五",
          sat: "六"
        },
        weeksFull: {
          sun: "星期日",
          mon: "星期一",
          tue: "星期二",
          wed: "星期三",
          thu: "星期四",
          fri: "星期五",
          sat: "星期六"
        },
        months: {
          jan: "一月",
          feb: "二月",
          mar: "三月",
          apr: "四月",
          may: "五月",
          jun: "六月",
          jul: "七月",
          aug: "八月",
          sep: "九月",
          oct: "十月",
          nov: "十一月",
          dec: "十二月"
        }
      },
      inputNumber: {
        decrease: "减少数值",
        increase: "增加数值"
      },
      select: {
        loading: "加载中",
        noMatch: "无匹配数据",
        noData: "无数据",
        placeholder: "请选择"
      },
      dropdown: {
        toggleDropdown: "切换下拉选项"
      },
      mention: {
        loading: "加载中"
      },
      cascader: {
        noMatch: "无匹配数据",
        loading: "加载中",
        placeholder: "请选择",
        noData: "暂无数据"
      },
      pagination: {
        goto: "前往",
        pagesize: "条/页",
        total: "共 {total} 条",
        pageClassifier: "页",
        page: "页",
        prev: "上一页",
        next: "下一页",
        currentPage: "第 {pager} 页",
        prevPages: "向前 {pager} 页",
        nextPages: "向后 {pager} 页",
        deprecationWarning: "你使用了一些已被废弃的用法，请参考 el-pagination 的官方文档"
      },
      dialog: {
        close: "关闭此对话框"
      },
      drawer: {
        close: "关闭此对话框"
      },
      messagebox: {
        title: "提示",
        confirm: "确定",
        cancel: "取消",
        error: "输入的数据不合法!",
        close: "关闭此对话框"
      },
      upload: {
        deleteTip: "按 delete 键可删除",
        delete: "删除",
        preview: "查看图片",
        continue: "继续上传"
      },
      slider: {
        defaultLabel: "滑块介于 {min} 至 {max}",
        defaultRangeStartLabel: "选择起始值",
        defaultRangeEndLabel: "选择结束值"
      },
      table: {
        emptyText: "暂无数据",
        confirmFilter: "筛选",
        resetFilter: "重置",
        clearFilter: "全部",
        sumText: "合计"
      },
      tour: {
        next: "下一步",
        previous: "上一步",
        finish: "结束导览"
      },
      tree: {
        emptyText: "暂无数据"
      },
      transfer: {
        noMatch: "无匹配数据",
        noData: "无数据",
        titles: ["列表 1", "列表 2"],
        filterPlaceholder: "请输入搜索内容",
        noCheckedFormat: "共 {total} 项",
        hasCheckedFormat: "已选 {checked}/{total} 项"
      },
      image: {
        error: "加载失败"
      },
      pageHeader: {
        title: "返回"
      },
      popconfirm: {
        confirmButtonText: "确定",
        cancelButtonText: "取消"
      },
      carousel: {
        leftArrow: "上一张幻灯片",
        rightArrow: "下一张幻灯片",
        indicator: "幻灯片切换至索引 {index}"
      }
    }
  };
  const _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  const _hoisted_1$3 = { class: "setAIBox" };
  const _hoisted_2$3 = { class: "tab-content" };
  const _hoisted_3$2 = {
    key: 0,
    style: { "float": "right", "color": "#E6A23C", "font-size": "12px" }
  };
  const _hoisted_4$2 = { class: "tab-content" };
  const _hoisted_5$2 = { class: "form-tips" };
  const _hoisted_6$1 = { class: "tab-content" };
  const _hoisted_7$1 = { class: "form-tips" };
  const _hoisted_8$1 = { class: "tab-content" };
  const _hoisted_9$1 = { class: "form-tips" };
  const _hoisted_10$1 = { class: "tab-content" };
  const _hoisted_11$1 = { class: "form-tips" };
  const _hoisted_12$1 = { class: "tab-content" };
  const _hoisted_13$1 = { class: "form-tips" };
  const _hoisted_14$1 = { class: "tab-content" };
  const _hoisted_15$1 = { class: "form-tips" };
  const _hoisted_16$1 = { class: "tab-content" };
  const _hoisted_17$1 = { class: "form-tips" };
  const _sfc_main$3 = {
    __name: "Ai",
    emits: ["updateAI"],
    setup(__props, { emit: __emit }) {
      const { proxy } = vue.getCurrentInstance();
      const activeTab = vue.ref("general");
      const currentAI = vue.ref("");
      const systemRoleCustom = vue.ref("");
      const useSystemRoleCustom = vue.ref(false);
      const promptCustom = vue.ref("");
      const usePromptCustom = vue.ref(false);
      const contentLengthLimit = vue.ref(500);
      const submitDataType = vue.ref("titleOnly");
      const geminiApiKey = vue.ref("");
      const geminiModel = vue.ref("gemini-2.0-flash");
      const qianwenApiKey = vue.ref("");
      const qianwenModel = vue.ref("qwen-turbo");
      const kimiApiKey = vue.ref("");
      const kimiModel = vue.ref("moonshot-v1-8k");
      const chatgptDomain = vue.ref("");
      const chatgptApiKey = vue.ref("");
      const chatgptModel = vue.ref("gpt-3.5-turbo");
      const deepseekDomain = vue.ref("");
      const deepseekApiKey = vue.ref("");
      const deepseekModel = vue.ref("deepseek-chat");
      const grokDomain = vue.ref("");
      const grokApiKey = vue.ref("");
      const grokModel = vue.ref("grok-3-mini-beta");
      const ollamaDomain = vue.ref("");
      const ollamaApiKey = vue.ref("");
      const ollamaModel = vue.ref("llama2");
      const emit = __emit;
      const aiOptions = vue.computed(() => {
        return [
          { value: "gemini", label: `Gemini (${geminiModel.value})`, disabled: !geminiApiKey.value },
          { value: "qianwen", label: `通义千问 (${qianwenModel.value})`, disabled: !qianwenApiKey.value },
          { value: "kimi", label: `Kimi (${kimiModel.value})`, disabled: !kimiApiKey.value },
          { value: "chatgpt", label: `ChatGPT (${chatgptModel.value})`, disabled: !chatgptApiKey.value },
          { value: "deepseek", label: `DeepSeek (${deepseekModel.value})`, disabled: !deepseekApiKey.value },
          { value: "grok", label: `Grok (${grokModel.value})`, disabled: !grokApiKey.value },
          { value: "ollama", label: `Ollama (${ollamaModel.value})`, disabled: !ollamaDomain.value }
        ];
      });
      const useMobileLayout = vue.ref(false);
      vue.onMounted(() => {
        checkScreenSize();
        window.addEventListener("resize", checkScreenSize);
      });
      vue.onUnmounted(() => {
        window.removeEventListener("resize", checkScreenSize);
      });
      function checkScreenSize() {
        useMobileLayout.value = window.innerWidth <= 768;
      }
      vue.onBeforeMount(() => {
        currentAI.value = proxy.$storage.getUserInfo("useAI") || "";
        systemRoleCustom.value = proxy.$storage.getUserInfo("systemRoleCustom") || "";
        useSystemRoleCustom.value = proxy.$storage.getUserInfo("useSystemRoleCustom") || false;
        promptCustom.value = proxy.$storage.getUserInfo("promptCustom") || "";
        usePromptCustom.value = proxy.$storage.getUserInfo("usePromptCustom") || false;
        contentLengthLimit.value = proxy.$storage.getUserInfo("contentLengthLimit") || 500;
        submitDataType.value = proxy.$storage.getUserInfo("submitDataType") || "titleOnly";
        geminiApiKey.value = proxy.$storage.getUserInfo("geminiApiKey") || "";
        geminiModel.value = proxy.$storage.getUserInfo("geminiModel") || "gemini-2.0-flash";
        qianwenApiKey.value = proxy.$storage.getUserInfo("qianwenApiKey") || "";
        qianwenModel.value = proxy.$storage.getUserInfo("qianwenModel") || "qwen-turbo";
        kimiApiKey.value = proxy.$storage.getUserInfo("kimiApiKey") || "";
        kimiModel.value = proxy.$storage.getUserInfo("kimiModel") || "moonshot-v1-8k";
        chatgptDomain.value = proxy.$storage.getUserInfo("chatgptDomain") || "";
        chatgptApiKey.value = proxy.$storage.getUserInfo("chatgptApiKey") || "";
        chatgptModel.value = proxy.$storage.getUserInfo("chatgptModel") || "gpt-3.5-turbo";
        deepseekDomain.value = proxy.$storage.getUserInfo("deepseekDomain") || "";
        deepseekApiKey.value = proxy.$storage.getUserInfo("deepseekApiKey") || "";
        deepseekModel.value = proxy.$storage.getUserInfo("deepseekModel") || "deepseek-chat";
        grokDomain.value = proxy.$storage.getUserInfo("grokDomain") || "";
        grokApiKey.value = proxy.$storage.getUserInfo("grokApiKey") || "";
        grokModel.value = proxy.$storage.getUserInfo("grokModel") || "grok-3-mini-beta";
        ollamaDomain.value = proxy.$storage.getUserInfo("ollamaDomain") || "";
        ollamaApiKey.value = proxy.$storage.getUserInfo("ollamaApiKey") || "";
        ollamaModel.value = proxy.$storage.getUserInfo("ollamaModel") || "llama2";
      });
      function onCurrentAIChange(value) {
        if (value && !isAIConfigValid(value)) {
          proxy.$message.error(`${getAILabel(value)}配置不完整，请先完成配置`);
          currentAI.value = "";
          return;
        }
        proxy.$storage.setUserInfo("useAI", value);
        emit("updateAI");
      }
      function isAIConfigValid(aiType) {
        switch (aiType) {
          case "gemini":
            return !!geminiApiKey.value;
          case "qianwen":
            return !!qianwenApiKey.value;
          case "kimi":
            return !!kimiApiKey.value;
          case "chatgpt":
            return !!chatgptApiKey.value;
          case "deepseek":
            return !!deepseekApiKey.value;
          case "grok":
            return !!grokApiKey.value;
          case "ollama":
            return !!ollamaDomain.value;
          default:
            return false;
        }
      }
      function getAILabel(aiType) {
        const option = aiOptions.value.find((opt) => opt.value === aiType);
        return option ? option.label : aiType;
      }
      function onDomainChange($event, aiName) {
        proxy.$storage.setUserInfo(aiName + "Domain", $event);
        emit("updateAI");
      }
      function onApiKeyChange($event, aiName) {
        proxy.$storage.setUserInfo(aiName + "ApiKey", $event);
        emit("updateAI");
      }
      function onModelChange($event, aiName) {
        proxy.$storage.setUserInfo(aiName + "Model", $event);
        emit("updateAI");
      }
      function onSystemRoleCustomChange(e) {
        proxy.$storage.setUserInfo("systemRoleCustom", e);
        emit("updateAI");
      }
      function onUseSystemRoleCustomChange(e) {
        if (!useSystemRoleCustom.value && !systemRoleCustom.value) {
          proxy.$message.error("请先填写：自定义 SystemRole");
          useSystemRoleCustom.value = false;
          return;
        }
        proxy.$storage.setUserInfo("useSystemRoleCustom", useSystemRoleCustom.value);
        proxy.$storage.setUserInfo("systemRoleCustom", systemRoleCustom.value);
        emit("updateAI");
      }
      function onPromptCustomChange(e) {
        proxy.$storage.setUserInfo("promptCustom", e);
        emit("updateAI");
      }
      function onUsePromptCustomChange(e) {
        if (!usePromptCustom.value && !promptCustom.value) {
          proxy.$message.error("请先填写：自定义 Prompt");
          usePromptCustom.value = false;
          return;
        }
        if (!usePromptCustom.value && promptCustom.value.indexOf("{{title}}") == -1) {
          proxy.$message.error("请检查自定义 Prompt 中是否包含变量：{{title}}");
          usePromptCustom.value = false;
          return;
        }
        proxy.$storage.setUserInfo("usePromptCustom", usePromptCustom.value);
        proxy.$storage.setUserInfo("promptCustom", promptCustom.value);
        emit("updateAI");
      }
      function onContentLengthLimitChange(e) {
        if (contentLengthLimit.value < 100 || contentLengthLimit.value > 1e4) {
          proxy.$message.error("内容长度限制应在 100-10000 字之间");
          contentLengthLimit.value = 500;
          return;
        }
        proxy.$storage.setUserInfo("contentLengthLimit", contentLengthLimit.value);
        emit("updateAI");
      }
      function onSubmitDataTypeChange(value) {
        proxy.$storage.setUserInfo("submitDataType", value);
        emit("updateAI");
      }
      return (_ctx, _cache) => {
        const _component_el_radio = vue.resolveComponent("el-radio");
        const _component_el_radio_group = vue.resolveComponent("el-radio-group");
        const _component_el_tooltip = vue.resolveComponent("el-tooltip");
        const _component_el_form_item = vue.resolveComponent("el-form-item");
        const _component_el_input_number = vue.resolveComponent("el-input-number");
        const _component_el_option = vue.resolveComponent("el-option");
        const _component_el_select = vue.resolveComponent("el-select");
        const _component_el_input = vue.resolveComponent("el-input");
        const _component_el_switch = vue.resolveComponent("el-switch");
        const _component_el_form = vue.resolveComponent("el-form");
        const _component_el_tab_pane = vue.resolveComponent("el-tab-pane");
        const _component_el_alert = vue.resolveComponent("el-alert");
        const _component_el_link = vue.resolveComponent("el-link");
        const _component_el_tabs = vue.resolveComponent("el-tabs");
        const _component_el_card = vue.resolveComponent("el-card");
        return vue.openBlock(), vue.createElementBlock("div", _hoisted_1$3, [
          vue.createVNode(_component_el_card, {
            class: "box-card",
            "body-style": { padding: "0" },
            shadow: "never"
          }, {
            default: vue.withCtx(() => [
              vue.createVNode(_component_el_tabs, {
                modelValue: activeTab.value,
                "onUpdate:modelValue": _cache[43] || (_cache[43] = ($event) => activeTab.value = $event),
                type: "border-card"
              }, {
                default: vue.withCtx(() => [
                  vue.createVNode(_component_el_tab_pane, {
                    label: "通用设置",
                    name: "general"
                  }, {
                    default: vue.withCtx(() => [
                      vue.createElementVNode("div", _hoisted_2$3, [
                        vue.createVNode(_component_el_form, {
                          "label-width": useMobileLayout.value ? "auto" : "120",
                          "label-position": useMobileLayout.value ? "top" : "left",
                          size: "small"
                        }, {
                          default: vue.withCtx(() => [
                            vue.createVNode(_component_el_form_item, { label: "回帖依据" }, {
                              default: vue.withCtx(() => [
                                vue.createVNode(_component_el_tooltip, {
                                  content: "选择生成回帖时所依据的数据类型",
                                  placement: "top"
                                }, {
                                  default: vue.withCtx(() => [
                                    vue.createVNode(_component_el_radio_group, {
                                      modelValue: submitDataType.value,
                                      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => submitDataType.value = $event),
                                      onChange: onSubmitDataTypeChange,
                                      size: "small"
                                    }, {
                                      default: vue.withCtx(() => [
                                        vue.createVNode(_component_el_radio, { value: "titleOnly" }, {
                                          default: vue.withCtx(() => _cache[44] || (_cache[44] = [
                                            vue.createTextVNode("仅标题")
                                          ])),
                                          _: 1
                                        }),
                                        vue.createVNode(_component_el_radio, { value: "titleAndContent" }, {
                                          default: vue.withCtx(() => _cache[45] || (_cache[45] = [
                                            vue.createTextVNode("标题和内容")
                                          ])),
                                          _: 1
                                        })
                                      ]),
                                      _: 1
                                    }, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            vue.createVNode(_component_el_form_item, { label: "内容长度限制" }, {
                              default: vue.withCtx(() => [
                                vue.createVNode(_component_el_tooltip, {
                                  content: "设置从帖子中提取的内容字数，默认 500 字。范围 100-10000",
                                  placement: "top"
                                }, {
                                  default: vue.withCtx(() => [
                                    vue.createVNode(_component_el_input_number, {
                                      modelValue: contentLengthLimit.value,
                                      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => contentLengthLimit.value = $event),
                                      onChange: onContentLengthLimitChange,
                                      min: 100,
                                      max: 1e4,
                                      step: 100
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                }),
                                _cache[46] || (_cache[46] = vue.createElementVNode("span", { style: { "margin-left": "8px", "font-size": "12px", "color": "#909399" } }, "字", -1))
                              ]),
                              _: 1
                            }),
                            vue.createVNode(_component_el_form_item, { label: "选择AI" }, {
                              default: vue.withCtx(() => [
                                vue.createVNode(_component_el_select, {
                                  modelValue: currentAI.value,
                                  "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => currentAI.value = $event),
                                  placeholder: "选择AI",
                                  onChange: onCurrentAIChange,
                                  style: vue.normalizeStyle(useMobileLayout.value ? "width: 100%" : "width: 220px")
                                }, {
                                  default: vue.withCtx(() => [
                                    vue.createVNode(_component_el_option, {
                                      value: "",
                                      label: "请选择"
                                    }),
                                    (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(aiOptions.value, (item) => {
                                      return vue.openBlock(), vue.createBlock(_component_el_option, {
                                        key: item.value,
                                        label: item.label,
                                        value: item.value,
                                        disabled: item.disabled
                                      }, {
                                        default: vue.withCtx(() => [
                                          vue.createElementVNode("span", {
                                            style: vue.normalizeStyle({ color: item.disabled ? "#909399" : "#606266" })
                                          }, vue.toDisplayString(item.label), 5),
                                          item.disabled ? (vue.openBlock(), vue.createElementBlock("span", _hoisted_3$2, "未配置")) : vue.createCommentVNode("", true)
                                        ]),
                                        _: 2
                                      }, 1032, ["label", "value", "disabled"]);
                                    }), 128))
                                  ]),
                                  _: 1
                                }, 8, ["modelValue", "style"])
                              ]),
                              _: 1
                            }),
                            vue.createVNode(_component_el_form_item, { label: "系统角色" }, {
                              default: vue.withCtx(() => [
                                vue.createVNode(_component_el_tooltip, {
                                  content: "自定义系统角色，帮你获得更个性化的回帖内容。",
                                  placement: "top"
                                }, {
                                  default: vue.withCtx(() => [
                                    vue.createVNode(_component_el_input, {
                                      type: "textarea",
                                      modelValue: systemRoleCustom.value,
                                      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => systemRoleCustom.value = $event),
                                      onChange: onSystemRoleCustomChange,
                                      placeholder: `默认：${vue.unref(proxy).$app.systemRole}`
                                    }, null, 8, ["modelValue", "placeholder"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            vue.createVNode(_component_el_form_item, { label: "启用" }, {
                              default: vue.withCtx(() => [
                                vue.createVNode(_component_el_switch, {
                                  modelValue: useSystemRoleCustom.value,
                                  "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => useSystemRoleCustom.value = $event),
                                  onChange: onUseSystemRoleCustomChange
                                }, null, 8, ["modelValue"])
                              ]),
                              _: 1
                            }),
                            vue.createVNode(_component_el_form_item, { label: "提示词" }, {
                              default: vue.withCtx(() => [
                                vue.createVNode(_component_el_tooltip, {
                                  content: "自定义提示词，帮你获得更个性化的回帖内容。必须包含唯一变量：{{title}}",
                                  placement: "top"
                                }, {
                                  default: vue.withCtx(() => [
                                    vue.createVNode(_component_el_input, {
                                      type: "textarea",
                                      modelValue: promptCustom.value,
                                      "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => promptCustom.value = $event),
                                      onChange: onPromptCustomChange,
                                      placeholder: `默认：${vue.unref(proxy).$app.prompt}`
                                    }, null, 8, ["modelValue", "placeholder"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            vue.createVNode(_component_el_form_item, { label: "启用" }, {
                              default: vue.withCtx(() => [
                                vue.createVNode(_component_el_switch, {
                                  modelValue: usePromptCustom.value,
                                  "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => usePromptCustom.value = $event),
                                  onChange: onUsePromptCustomChange
                                }, null, 8, ["modelValue"])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["label-width", "label-position"])
                      ])
                    ]),
                    _: 1
                  }),
                  vue.createVNode(_component_el_tab_pane, {
                    label: "Gemini",
                    name: "gemini"
                  }, {
                    default: vue.withCtx(() => [
                      vue.createElementVNode("div", _hoisted_4$2, [
                        vue.createElementVNode("div", _hoisted_5$2, [
                          vue.createVNode(_component_el_alert, {
                            type: "info",
                            closable: false,
                            "show-icon": ""
                          }, {
                            default: vue.withCtx(() => _cache[47] || (_cache[47] = [
                              vue.createElementVNode("p", { style: { "margin": "0" } }, [
                                vue.createTextVNode("带 "),
                                vue.createElementVNode("span", { class: "required-star" }, "*"),
                                vue.createTextVNode(" 标记的字段为必填项")
                              ], -1)
                            ])),
                            _: 1
                          })
                        ]),
                        vue.createVNode(_component_el_form, {
                          "label-width": useMobileLayout.value ? "auto" : "120",
                          "label-position": useMobileLayout.value ? "top" : "left",
                          size: "small"
                        }, {
                          default: vue.withCtx(() => [
                            vue.createVNode(_component_el_form_item, {
                              label: "API Key",
                              required: ""
                            }, {
                              default: vue.withCtx(() => [
                                vue.createVNode(_component_el_tooltip, {
                                  content: "获取API Key：https://aistudio.google.com/app/apikey",
                                  placement: "top"
                                }, {
                                  default: vue.withCtx(() => [
                                    vue.createVNode(_component_el_input, {
                                      modelValue: geminiApiKey.value,
                                      "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => geminiApiKey.value = $event),
                                      onChange: _cache[8] || (_cache[8] = ($event) => onApiKeyChange($event, "gemini"))
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            vue.createVNode(_component_el_form_item, {
                              label: "模型选择",
                              required: ""
                            }, {
                              default: vue.withCtx(() => [
                                vue.createVNode(_component_el_tooltip, {
                                  content: "默认使用：gemini-2.0-flash，需接口支持",
                                  placement: "top"
                                }, {
                                  default: vue.withCtx(() => [
                                    vue.createVNode(_component_el_input, {
                                      modelValue: geminiModel.value,
                                      "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => geminiModel.value = $event),
                                      onChange: _cache[10] || (_cache[10] = ($event) => onModelChange($event, "gemini")),
                                      placeholder: "gemini-2.0-flash"
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                }),
                                vue.createVNode(_component_el_link, {
                                  type: "primary",
                                  underline: false,
                                  href: "https://ai.google.dev/gemini-api/docs/models",
                                  target: "_blank",
                                  style: { "font-size": "12px" }
                                }, {
                                  default: vue.withCtx(() => _cache[48] || (_cache[48] = [
                                    vue.createTextVNode("可用模型")
                                  ])),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["label-width", "label-position"])
                      ])
                    ]),
                    _: 1
                  }),
                  vue.createVNode(_component_el_tab_pane, {
                    label: "通义千问",
                    name: "qianwen"
                  }, {
                    default: vue.withCtx(() => [
                      vue.createElementVNode("div", _hoisted_6$1, [
                        vue.createElementVNode("div", _hoisted_7$1, [
                          vue.createVNode(_component_el_alert, {
                            type: "info",
                            closable: false,
                            "show-icon": ""
                          }, {
                            default: vue.withCtx(() => _cache[49] || (_cache[49] = [
                              vue.createElementVNode("p", { style: { "margin": "0" } }, [
                                vue.createTextVNode("带 "),
                                vue.createElementVNode("span", { class: "required-star" }, "*"),
                                vue.createTextVNode(" 标记的字段为必填项")
                              ], -1)
                            ])),
                            _: 1
                          })
                        ]),
                        vue.createVNode(_component_el_form, {
                          "label-width": useMobileLayout.value ? "auto" : "120",
                          "label-position": useMobileLayout.value ? "top" : "left",
                          size: "small"
                        }, {
                          default: vue.withCtx(() => [
                            vue.createVNode(_component_el_form_item, {
                              label: "API Key",
                              required: ""
                            }, {
                              default: vue.withCtx(() => [
                                vue.createVNode(_component_el_tooltip, {
                                  content: "获取API Key：https://dashscope.console.aliyun.com/apiKey",
                                  placement: "top"
                                }, {
                                  default: vue.withCtx(() => [
                                    vue.createVNode(_component_el_input, {
                                      modelValue: qianwenApiKey.value,
                                      "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => qianwenApiKey.value = $event),
                                      onChange: _cache[12] || (_cache[12] = ($event) => onApiKeyChange($event, "qianwen"))
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            vue.createVNode(_component_el_form_item, {
                              label: "模型选择",
                              required: ""
                            }, {
                              default: vue.withCtx(() => [
                                vue.createVNode(_component_el_tooltip, {
                                  content: "默认使用：qwen-turbo，需接口支持",
                                  placement: "top"
                                }, {
                                  default: vue.withCtx(() => [
                                    vue.createVNode(_component_el_input, {
                                      modelValue: qianwenModel.value,
                                      "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => qianwenModel.value = $event),
                                      onChange: _cache[14] || (_cache[14] = ($event) => onModelChange($event, "qianwen")),
                                      placeholder: "qwen-turbo"
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                }),
                                vue.createVNode(_component_el_link, {
                                  type: "primary",
                                  underline: false,
                                  href: "https://help.aliyun.com/zh/model-studio/models",
                                  target: "_blank",
                                  style: { "font-size": "12px" }
                                }, {
                                  default: vue.withCtx(() => _cache[50] || (_cache[50] = [
                                    vue.createTextVNode("可用模型")
                                  ])),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["label-width", "label-position"])
                      ])
                    ]),
                    _: 1
                  }),
                  vue.createVNode(_component_el_tab_pane, {
                    label: "Kimi",
                    name: "kimi"
                  }, {
                    default: vue.withCtx(() => [
                      vue.createElementVNode("div", _hoisted_8$1, [
                        vue.createElementVNode("div", _hoisted_9$1, [
                          vue.createVNode(_component_el_alert, {
                            type: "info",
                            closable: false,
                            "show-icon": ""
                          }, {
                            default: vue.withCtx(() => _cache[51] || (_cache[51] = [
                              vue.createElementVNode("p", { style: { "margin": "0" } }, [
                                vue.createTextVNode("带 "),
                                vue.createElementVNode("span", { class: "required-star" }, "*"),
                                vue.createTextVNode(" 标记的字段为必填项")
                              ], -1)
                            ])),
                            _: 1
                          })
                        ]),
                        vue.createVNode(_component_el_form, {
                          "label-width": useMobileLayout.value ? "auto" : "120",
                          "label-position": useMobileLayout.value ? "top" : "left",
                          size: "small"
                        }, {
                          default: vue.withCtx(() => [
                            vue.createVNode(_component_el_form_item, {
                              label: "API Key",
                              required: ""
                            }, {
                              default: vue.withCtx(() => [
                                vue.createVNode(_component_el_tooltip, {
                                  content: "获取API Key：https://platform.moonshot.cn/console/api-keys",
                                  placement: "top"
                                }, {
                                  default: vue.withCtx(() => [
                                    vue.createVNode(_component_el_input, {
                                      modelValue: kimiApiKey.value,
                                      "onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => kimiApiKey.value = $event),
                                      onChange: _cache[16] || (_cache[16] = ($event) => onApiKeyChange($event, "kimi"))
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            vue.createVNode(_component_el_form_item, {
                              label: "模型选择",
                              required: ""
                            }, {
                              default: vue.withCtx(() => [
                                vue.createVNode(_component_el_tooltip, {
                                  content: "默认使用：moonshot-v1-8k，需接口支持",
                                  placement: "top"
                                }, {
                                  default: vue.withCtx(() => [
                                    vue.createVNode(_component_el_input, {
                                      modelValue: kimiModel.value,
                                      "onUpdate:modelValue": _cache[17] || (_cache[17] = ($event) => kimiModel.value = $event),
                                      onChange: _cache[18] || (_cache[18] = ($event) => onModelChange($event, "kimi")),
                                      placeholder: "moonshot-v1-8k"
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                }),
                                vue.createVNode(_component_el_link, {
                                  type: "primary",
                                  underline: false,
                                  href: "https://platform.moonshot.cn/docs/pricing/chat#%E4%BA%A7%E5%93%81%E5%AE%9A%E4%BB%B7",
                                  target: "_blank",
                                  style: { "font-size": "12px" }
                                }, {
                                  default: vue.withCtx(() => _cache[52] || (_cache[52] = [
                                    vue.createTextVNode("可用模型")
                                  ])),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["label-width", "label-position"])
                      ])
                    ]),
                    _: 1
                  }),
                  vue.createVNode(_component_el_tab_pane, {
                    label: "ChatGPT",
                    name: "chatgpt"
                  }, {
                    default: vue.withCtx(() => [
                      vue.createElementVNode("div", _hoisted_10$1, [
                        vue.createElementVNode("div", _hoisted_11$1, [
                          vue.createVNode(_component_el_alert, {
                            type: "info",
                            closable: false,
                            "show-icon": ""
                          }, {
                            default: vue.withCtx(() => _cache[53] || (_cache[53] = [
                              vue.createElementVNode("p", { style: { "margin": "0" } }, [
                                vue.createTextVNode("带 "),
                                vue.createElementVNode("span", { class: "required-star" }, "*"),
                                vue.createTextVNode(" 标记的字段为必填项")
                              ], -1)
                            ])),
                            _: 1
                          })
                        ]),
                        vue.createVNode(_component_el_form, {
                          "label-width": useMobileLayout.value ? "auto" : "120",
                          "label-position": useMobileLayout.value ? "top" : "left",
                          size: "small"
                        }, {
                          default: vue.withCtx(() => [
                            vue.createVNode(_component_el_form_item, { label: "API Domain" }, {
                              default: vue.withCtx(() => [
                                vue.createVNode(_component_el_tooltip, {
                                  content: "请自行寻找可用域名，example: chat.customai.com",
                                  placement: "top"
                                }, {
                                  default: vue.withCtx(() => [
                                    vue.createVNode(_component_el_input, {
                                      modelValue: chatgptDomain.value,
                                      "onUpdate:modelValue": _cache[19] || (_cache[19] = ($event) => chatgptDomain.value = $event),
                                      onChange: _cache[20] || (_cache[20] = ($event) => onDomainChange($event, "chatgpt"))
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            vue.createVNode(_component_el_form_item, {
                              label: "API Key",
                              required: ""
                            }, {
                              default: vue.withCtx(() => [
                                vue.createVNode(_component_el_tooltip, {
                                  content: "按接口规则填写",
                                  placement: "top"
                                }, {
                                  default: vue.withCtx(() => [
                                    vue.createVNode(_component_el_input, {
                                      modelValue: chatgptApiKey.value,
                                      "onUpdate:modelValue": _cache[21] || (_cache[21] = ($event) => chatgptApiKey.value = $event),
                                      onChange: _cache[22] || (_cache[22] = ($event) => onApiKeyChange($event, "chatgpt"))
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            vue.createVNode(_component_el_form_item, {
                              label: "模型选择",
                              required: ""
                            }, {
                              default: vue.withCtx(() => [
                                vue.createVNode(_component_el_tooltip, {
                                  content: "默认使用：gpt-3.5-turbo，需接口支持",
                                  placement: "top"
                                }, {
                                  default: vue.withCtx(() => [
                                    vue.createVNode(_component_el_input, {
                                      modelValue: chatgptModel.value,
                                      "onUpdate:modelValue": _cache[23] || (_cache[23] = ($event) => chatgptModel.value = $event),
                                      onChange: _cache[24] || (_cache[24] = ($event) => onModelChange($event, "chatgpt")),
                                      placeholder: "gpt-3.5-turbo"
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                }),
                                vue.createVNode(_component_el_link, {
                                  type: "primary",
                                  underline: false,
                                  href: "https://platform.openai.com/docs/models",
                                  target: "_blank",
                                  style: { "font-size": "12px" }
                                }, {
                                  default: vue.withCtx(() => _cache[54] || (_cache[54] = [
                                    vue.createTextVNode("可用模型")
                                  ])),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["label-width", "label-position"])
                      ])
                    ]),
                    _: 1
                  }),
                  vue.createVNode(_component_el_tab_pane, {
                    label: "DeepSeek",
                    name: "deepseek"
                  }, {
                    default: vue.withCtx(() => [
                      vue.createElementVNode("div", _hoisted_12$1, [
                        vue.createElementVNode("div", _hoisted_13$1, [
                          vue.createVNode(_component_el_alert, {
                            type: "info",
                            closable: false,
                            "show-icon": ""
                          }, {
                            default: vue.withCtx(() => _cache[55] || (_cache[55] = [
                              vue.createElementVNode("p", { style: { "margin": "0" } }, [
                                vue.createTextVNode("带 "),
                                vue.createElementVNode("span", { class: "required-star" }, "*"),
                                vue.createTextVNode(" 标记的字段为必填项")
                              ], -1)
                            ])),
                            _: 1
                          })
                        ]),
                        vue.createVNode(_component_el_form, {
                          "label-width": useMobileLayout.value ? "auto" : "120",
                          "label-position": useMobileLayout.value ? "top" : "left",
                          size: "small"
                        }, {
                          default: vue.withCtx(() => [
                            vue.createVNode(_component_el_form_item, { label: "API Domain" }, {
                              default: vue.withCtx(() => [
                                vue.createVNode(_component_el_tooltip, {
                                  content: "请自行寻找可用域名，example: chat.customai.com",
                                  placement: "top"
                                }, {
                                  default: vue.withCtx(() => [
                                    vue.createVNode(_component_el_input, {
                                      modelValue: deepseekDomain.value,
                                      "onUpdate:modelValue": _cache[25] || (_cache[25] = ($event) => deepseekDomain.value = $event),
                                      onChange: _cache[26] || (_cache[26] = ($event) => onDomainChange($event, "deepseek"))
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            vue.createVNode(_component_el_form_item, {
                              label: "API Key",
                              required: ""
                            }, {
                              default: vue.withCtx(() => [
                                vue.createVNode(_component_el_tooltip, {
                                  content: "按接口规则填写",
                                  placement: "top"
                                }, {
                                  default: vue.withCtx(() => [
                                    vue.createVNode(_component_el_input, {
                                      modelValue: deepseekApiKey.value,
                                      "onUpdate:modelValue": _cache[27] || (_cache[27] = ($event) => deepseekApiKey.value = $event),
                                      onChange: _cache[28] || (_cache[28] = ($event) => onApiKeyChange($event, "deepseek"))
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            vue.createVNode(_component_el_form_item, {
                              label: "模型选择",
                              required: ""
                            }, {
                              default: vue.withCtx(() => [
                                vue.createVNode(_component_el_tooltip, {
                                  content: "默认使用：deepseek-chat，需接口支持",
                                  placement: "top"
                                }, {
                                  default: vue.withCtx(() => [
                                    vue.createVNode(_component_el_input, {
                                      modelValue: deepseekModel.value,
                                      "onUpdate:modelValue": _cache[29] || (_cache[29] = ($event) => deepseekModel.value = $event),
                                      onChange: _cache[30] || (_cache[30] = ($event) => onModelChange($event, "deepseek")),
                                      placeholder: "deepseek-chat"
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                }),
                                vue.createVNode(_component_el_link, {
                                  type: "primary",
                                  underline: false,
                                  href: "https://api-docs.deepseek.com/zh-cn/quick_start/pricing",
                                  target: "_blank",
                                  style: { "font-size": "12px" }
                                }, {
                                  default: vue.withCtx(() => _cache[56] || (_cache[56] = [
                                    vue.createTextVNode("可用模型")
                                  ])),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["label-width", "label-position"])
                      ])
                    ]),
                    _: 1
                  }),
                  vue.createVNode(_component_el_tab_pane, {
                    label: "Grok",
                    name: "grok"
                  }, {
                    default: vue.withCtx(() => [
                      vue.createElementVNode("div", _hoisted_14$1, [
                        vue.createElementVNode("div", _hoisted_15$1, [
                          vue.createVNode(_component_el_alert, {
                            type: "info",
                            closable: false,
                            "show-icon": ""
                          }, {
                            default: vue.withCtx(() => _cache[57] || (_cache[57] = [
                              vue.createElementVNode("p", { style: { "margin": "0" } }, [
                                vue.createTextVNode("带 "),
                                vue.createElementVNode("span", { class: "required-star" }, "*"),
                                vue.createTextVNode(" 标记的字段为必填项")
                              ], -1)
                            ])),
                            _: 1
                          })
                        ]),
                        vue.createVNode(_component_el_form, {
                          "label-width": useMobileLayout.value ? "auto" : "120",
                          "label-position": useMobileLayout.value ? "top" : "left",
                          size: "small"
                        }, {
                          default: vue.withCtx(() => [
                            vue.createVNode(_component_el_form_item, { label: "API Domain" }, {
                              default: vue.withCtx(() => [
                                vue.createVNode(_component_el_tooltip, {
                                  content: "请自行寻找可用域名，example: chat.customai.com",
                                  placement: "top"
                                }, {
                                  default: vue.withCtx(() => [
                                    vue.createVNode(_component_el_input, {
                                      modelValue: grokDomain.value,
                                      "onUpdate:modelValue": _cache[31] || (_cache[31] = ($event) => grokDomain.value = $event),
                                      onChange: _cache[32] || (_cache[32] = ($event) => onDomainChange($event, "grok"))
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            vue.createVNode(_component_el_form_item, {
                              label: "API Key",
                              required: ""
                            }, {
                              default: vue.withCtx(() => [
                                vue.createVNode(_component_el_tooltip, {
                                  content: "按接口规则填写",
                                  placement: "top"
                                }, {
                                  default: vue.withCtx(() => [
                                    vue.createVNode(_component_el_input, {
                                      modelValue: grokApiKey.value,
                                      "onUpdate:modelValue": _cache[33] || (_cache[33] = ($event) => grokApiKey.value = $event),
                                      onChange: _cache[34] || (_cache[34] = ($event) => onApiKeyChange($event, "grok"))
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            vue.createVNode(_component_el_form_item, {
                              label: "模型选择",
                              required: ""
                            }, {
                              default: vue.withCtx(() => [
                                vue.createVNode(_component_el_tooltip, {
                                  content: "默认使用：grok-3-mini-beta，需接口支持",
                                  placement: "top"
                                }, {
                                  default: vue.withCtx(() => [
                                    vue.createVNode(_component_el_input, {
                                      modelValue: grokModel.value,
                                      "onUpdate:modelValue": _cache[35] || (_cache[35] = ($event) => grokModel.value = $event),
                                      onChange: _cache[36] || (_cache[36] = ($event) => onModelChange($event, "grok")),
                                      placeholder: "grok-3-mini-beta"
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                }),
                                vue.createVNode(_component_el_link, {
                                  type: "primary",
                                  underline: false,
                                  href: "https://docs.x.ai/docs/models",
                                  target: "_blank",
                                  style: { "font-size": "12px" }
                                }, {
                                  default: vue.withCtx(() => _cache[58] || (_cache[58] = [
                                    vue.createTextVNode("可用模型")
                                  ])),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["label-width", "label-position"])
                      ])
                    ]),
                    _: 1
                  }),
                  vue.createVNode(_component_el_tab_pane, {
                    label: "Ollama",
                    name: "ollama"
                  }, {
                    default: vue.withCtx(() => [
                      vue.createElementVNode("div", _hoisted_16$1, [
                        vue.createElementVNode("div", _hoisted_17$1, [
                          vue.createVNode(_component_el_alert, {
                            type: "info",
                            closable: false,
                            "show-icon": ""
                          }, {
                            default: vue.withCtx(() => _cache[59] || (_cache[59] = [
                              vue.createElementVNode("p", { style: { "margin": "0" } }, [
                                vue.createTextVNode("带 "),
                                vue.createElementVNode("span", { class: "required-star" }, "*"),
                                vue.createTextVNode(" 标记的字段为必填项")
                              ], -1)
                            ])),
                            _: 1
                          })
                        ]),
                        vue.createVNode(_component_el_form, {
                          "label-width": useMobileLayout.value ? "auto" : "120",
                          "label-position": useMobileLayout.value ? "top" : "left",
                          size: "small"
                        }, {
                          default: vue.withCtx(() => [
                            vue.createVNode(_component_el_form_item, { label: "API Domain" }, {
                              default: vue.withCtx(() => [
                                vue.createVNode(_component_el_tooltip, {
                                  content: "Ollama API 地址，example: localhost:11434 或 ollama.example.com",
                                  placement: "top"
                                }, {
                                  default: vue.withCtx(() => [
                                    vue.createVNode(_component_el_input, {
                                      modelValue: ollamaDomain.value,
                                      "onUpdate:modelValue": _cache[37] || (_cache[37] = ($event) => ollamaDomain.value = $event),
                                      onChange: _cache[38] || (_cache[38] = ($event) => onDomainChange($event, "ollama")),
                                      placeholder: "localhost:11434"
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            vue.createVNode(_component_el_form_item, { label: "API Key" }, {
                              default: vue.withCtx(() => [
                                vue.createVNode(_component_el_tooltip, {
                                  content: "可选，如果 Ollama 服务器设置了认证则需要填写",
                                  placement: "top"
                                }, {
                                  default: vue.withCtx(() => [
                                    vue.createVNode(_component_el_input, {
                                      modelValue: ollamaApiKey.value,
                                      "onUpdate:modelValue": _cache[39] || (_cache[39] = ($event) => ollamaApiKey.value = $event),
                                      onChange: _cache[40] || (_cache[40] = ($event) => onApiKeyChange($event, "ollama"))
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            vue.createVNode(_component_el_form_item, {
                              label: "模型选择",
                              required: ""
                            }, {
                              default: vue.withCtx(() => [
                                vue.createVNode(_component_el_tooltip, {
                                  content: "默认使用：llama2，根据本地已下载模型填写",
                                  placement: "top"
                                }, {
                                  default: vue.withCtx(() => [
                                    vue.createVNode(_component_el_input, {
                                      modelValue: ollamaModel.value,
                                      "onUpdate:modelValue": _cache[41] || (_cache[41] = ($event) => ollamaModel.value = $event),
                                      onChange: _cache[42] || (_cache[42] = ($event) => onModelChange($event, "ollama")),
                                      placeholder: "llama2"
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                }),
                                vue.createVNode(_component_el_link, {
                                  type: "primary",
                                  underline: false,
                                  href: "https://ollama.com/library",
                                  target: "_blank",
                                  style: { "font-size": "12px" }
                                }, {
                                  default: vue.withCtx(() => _cache[60] || (_cache[60] = [
                                    vue.createTextVNode("可用模型")
                                  ])),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["label-width", "label-position"])
                      ])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["modelValue"])
            ]),
            _: 1
          })
        ]);
      };
    }
  };
  const AI = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-99b287bf"]]);
  var _GM_getValue = /* @__PURE__ */ (() => typeof GM_getValue != "undefined" ? GM_getValue : void 0)();
  var _GM_info = /* @__PURE__ */ (() => typeof GM_info != "undefined" ? GM_info : void 0)();
  var _GM_listValues = /* @__PURE__ */ (() => typeof GM_listValues != "undefined" ? GM_listValues : void 0)();
  var _GM_setValue = /* @__PURE__ */ (() => typeof GM_setValue != "undefined" ? GM_setValue : void 0)();
  var _GM_xmlhttpRequest = /* @__PURE__ */ (() => typeof GM_xmlhttpRequest != "undefined" ? GM_xmlhttpRequest : void 0)();
  var _unsafeWindow = /* @__PURE__ */ (() => typeof unsafeWindow != "undefined" ? unsafeWindow : void 0)();
  const http = function(api, data, method) {
    method = method ? method.toLowerCase() : "post";
    return new Promise((resolve, reject) => {
      let url = `https://quickreply.bmqy.net/api${api}`;
      if (method === "get") {
        url += `?${Object.keys(data).map((key) => key + "=" + encodeURIComponent(data[key])).join("&")}`;
      }
      _GM_xmlhttpRequest({
        method,
        url,
        headers: {
          "Content-Type": "application/json; charset=utf-8"
        },
        data: method === "post" ? `${JSON.stringify(data)}` : null,
        responseType: "json",
        onload: function(xhr) {
          if (xhr.status == 200) {
            resolve(xhr.response);
          } else {
            reject(xhr.response);
          }
        },
        onerror: function(xhr) {
          reject(xhr.response);
        }
      });
    });
  };
  const Api = {
    install: (app2, options) => {
      app2.config.globalProperties.$api = {
        // 获取网友分享的回复
        selectList: async function(page = 0, prop = "replyId", order = "descending") {
          return await http("/selectList", {
            page,
            prop,
            order
          }, "get");
        },
        // 更新收藏数量
        collectCountUpdate: async function(replyId) {
          return await http("/collectCountUpdate", {
            replyId
          });
        },
        // 更新点赞数量
        likeCountUpdate: async function(replyId) {
          return await http("/likeCountUpdate", {
            replyId
          });
        },
        // 添加网友分享的回复
        replyInsert: async function(content) {
          return await http("/replyInsert", {
            content
          });
        },
        // 用户注册
        register: async function(params) {
          return await http("/register", params);
        },
        // 用户登录
        login: async function(params) {
          return await http("/login", params);
        },
        // 上传列表
        upQuickReplyList: async function(params) {
          return await http("/uploadList", params);
        },
        // 下载列表
        downQuickReplyList: async function(params) {
          return await http("/downloadList", params);
        },
        // 上传全量备份
        upUserAll: async function(params) {
          return await http("/uploadAll", params);
        },
        // 下载全量备份
        downUserAll: async function(params) {
          return await http("/downloadAll", params);
        },
        // 获取AI回复
        getAIReply: function(title, content) {
          return new Promise((resolve, reject) => {
            let proxy = app2.config.globalProperties;
            let useAI = proxy.$storage.getUserInfo("useAI") || "";
            if (!title) {
              reject("参数无效");
            }
            let systemRole = proxy.$app.systemRole;
            let systemRoleCustom = proxy.$storage.getUserInfo("systemRoleCustom") || "";
            let useSystemRoleCustom = proxy.$storage.getUserInfo("useSystemRoleCustom") || false;
            if (useSystemRoleCustom && systemRoleCustom) {
              systemRole = systemRoleCustom;
            }
            let prompt = proxy.$app.prompt;
            let promptCustom = proxy.$storage.getUserInfo("promptCustom") || "";
            let usePromptCustom = proxy.$storage.getUserInfo("usePromptCustom") || false;
            if (usePromptCustom && promptCustom) {
              prompt = promptCustom;
            }
            let submitDataType = proxy.$storage.getUserInfo("submitDataType") || "titleAndContent";
            if (submitDataType === "titleOnly") {
              content = "";
            }
            prompt = prompt.replace("{{title}}", title);
            prompt = prompt.replace("{{content}}", content || "内容获取失败");
            proxy.$tools.log("[BBS QuickReply - API参数]");
            proxy.$tools.log("选择的AI:", useAI);
            proxy.$tools.log("传入的标题:", title);
            proxy.$tools.log("传入的正文内容:", content || "(没有正文仅使用标题)");
            proxy.$tools.log("最终执行的Prompt:", prompt);
            if (useAI == "gemini") {
              let geminiModel = proxy.$storage.getUserInfo("geminiModel") || "gemini-2.0-flash";
              let geminiApiKey = proxy.$storage.getUserInfo("geminiApiKey") || "";
              if (!geminiApiKey) {
                reject("无效api key");
              }
              let url = `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent?key=${geminiApiKey}`;
              let data = {
                "system_instruction": {
                  "parts": {
                    "text": systemRole
                  }
                },
                "contents": [
                  {
                    "parts": [
                      {
                        "text": prompt
                      }
                    ]
                  }
                ]
              };
              _GM_xmlhttpRequest({
                method: "POST",
                url,
                headers: {
                  "Content-Type": "application/json; charset=utf-8",
                  "User-Agent": `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36`
                },
                data: `${JSON.stringify(data)}`,
                responseType: "json",
                onload: function(xhr) {
                  proxy.$tools.log("[BBS QuickReply - Gemini响应]", xhr.status, xhr.response);
                  let { status, response } = xhr;
                  let { candidates, error } = response;
                  if (status !== 200) {
                    let res = JSON.parse(response);
                    let { error: err } = res;
                    reject(err.message);
                  } else {
                    if (error) {
                      reject(error.message);
                    }
                    resolve(candidates[0].content.parts[0].text);
                  }
                },
                onerror: function(xhr) {
                  reject(xhr.response);
                }
              });
            } else if (useAI == "qianwen") {
              let qianwenModel = proxy.$storage.getUserInfo("qianwenModel") || "qwen-turbo";
              let qianwenApiKey = proxy.$storage.getUserInfo("qianwenApiKey") || "";
              if (!qianwenApiKey) {
                reject("无效api key");
              }
              let url = "https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions";
              let data = {
                "model": `${qianwenModel}`,
                "messages": [
                  {
                    "role": "system",
                    "content": systemRole
                  },
                  {
                    "role": "user",
                    "content": prompt
                  }
                ]
              };
              _GM_xmlhttpRequest({
                method: "POST",
                url,
                headers: {
                  "Content-Type": "application/json; charset=utf-8",
                  "User-Agent": `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36`,
                  "Authorization": `Bearer ${qianwenApiKey}`
                },
                data: `${JSON.stringify(data)}`,
                responseType: "json",
                onload: function(xhr) {
                  proxy.$tools.log("[BBS QuickReply - 通义千问响应]", xhr.status, xhr.response);
                  let { status, response } = xhr;
                  let { choices, error } = response;
                  if (status !== 200) {
                    let res = JSON.parse(response);
                    let { error: err } = res;
                    reject(err.message);
                  } else {
                    if (error) {
                      reject(error.message);
                    }
                    let result = choices[0].message.content;
                    resolve(result);
                  }
                },
                onerror: function(xhr) {
                  reject(xhr.response);
                }
              });
            } else if (useAI == "kimi") {
              let kimiModel = proxy.$storage.getUserInfo("kimiModel") || "moonshot-v1-8k";
              let kimiApiKey = proxy.$storage.getUserInfo("kimiApiKey") || "";
              if (!kimiApiKey) {
                reject("无效api key");
              }
              let url = "https://api.moonshot.cn/v1/chat/completions";
              let data = {
                "model": `${kimiModel}`,
                "messages": [
                  {
                    role: "system",
                    content: systemRole
                  },
                  {
                    "role": "user",
                    "content": prompt
                  }
                ]
              };
              _GM_xmlhttpRequest({
                method: "POST",
                url,
                headers: {
                  "Content-Type": "application/json; charset=utf-8",
                  "User-Agent": `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36`,
                  "Authorization": `Bearer ${kimiApiKey}`
                },
                data: `${JSON.stringify(data)}`,
                responseType: "json",
                onload: function(xhr) {
                  proxy.$tools.log("[BBS QuickReply - Kimi响应]", xhr.status, xhr.response);
                  let { status, response } = xhr;
                  let { choices, error } = response;
                  if (status !== 200) {
                    let res = JSON.parse(response);
                    let { error: err } = res;
                    reject(err.message);
                  } else {
                    if (error) {
                      reject(error.message);
                    }
                    let result = choices[0].message.content;
                    resolve(result);
                  }
                },
                onerror: function(xhr) {
                  reject(xhr.response);
                }
              });
            } else if (useAI == "chatgpt") {
              let chatgptDomain = proxy.$storage.getUserInfo("chatgptDomain") || "api.openai.com";
              let chatgptModel = proxy.$storage.getUserInfo("chatgptModel") || "gpt-3.5-turbo";
              let chatgptApiKey = proxy.$storage.getUserInfo("chatgptApiKey") || "";
              if (!chatgptDomain) {
                reject("无效地址");
              }
              let url = `https://${chatgptDomain}/v1/chat/completions`;
              let data = {
                "model": `${chatgptModel}`,
                "messages": [
                  {
                    role: "system",
                    content: systemRole
                  },
                  {
                    "role": "user",
                    "content": prompt
                  }
                ],
                "stream": false
              };
              let headers = {
                "Content-Type": "application/json; charset=utf-8",
                "User-Agent": `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36`
              };
              if (chatgptApiKey) {
                headers["Authorization"] = `Bearer ${chatgptApiKey}`;
              }
              _GM_xmlhttpRequest({
                method: "POST",
                url,
                headers,
                data: `${JSON.stringify(data)}`,
                responseType: "json",
                onload: function(xhr) {
                  console.log("[BBS QuickReply - ChatGPT响应]", xhr.status, xhr.response);
                  let { status, response } = xhr;
                  let { choices, error } = response;
                  if (status !== 200) {
                    let res = JSON.parse(response);
                    let { error: err } = res;
                    reject(err.message);
                  } else {
                    if (error) {
                      reject(error.message);
                    }
                    let result = choices[0].message.content;
                    resolve(result);
                  }
                },
                onerror: function(xhr) {
                  reject(xhr.response);
                }
              });
            } else if (useAI == "deepseek") {
              let deepseekDomain = proxy.$storage.getUserInfo("deepseekDomain") || "api.deepseek.com";
              let deepseekModel = proxy.$storage.getUserInfo("deepseekModel") || "deepseek-chat";
              let deepseekApiKey = proxy.$storage.getUserInfo("deepseekApiKey") || "";
              if (!deepseekDomain) {
                reject("无效地址");
              }
              let url = `https://${deepseekDomain}/chat/completions`;
              let data = {
                "model": `${deepseekModel}`,
                "messages": [
                  {
                    role: "system",
                    content: systemRole
                  },
                  {
                    "role": "user",
                    "content": prompt
                  }
                ],
                "stream": false
              };
              let headers = {
                "Content-Type": "application/json; charset=utf-8",
                "User-Agent": `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36`
              };
              if (deepseekApiKey) {
                headers["Authorization"] = `Bearer ${deepseekApiKey}`;
              }
              _GM_xmlhttpRequest({
                method: "POST",
                url,
                headers,
                data: `${JSON.stringify(data)}`,
                responseType: "json",
                onload: function(xhr) {
                  console.log("[BBS QuickReply - DeepSeek响应]", xhr.status, xhr.response);
                  let { status, response } = xhr;
                  let { choices, error } = response;
                  if (status !== 200) {
                    let res = JSON.parse(response);
                    let { error: err } = res;
                    reject(err.message);
                  } else {
                    if (error) {
                      reject(error.message);
                    }
                    let result = choices[0].message.content;
                    resolve(result);
                  }
                },
                onerror: function(xhr) {
                  reject(xhr.response);
                }
              });
            } else if (useAI == "grok") {
              let grokDomain = proxy.$storage.getUserInfo("grokDomain") || "api.x.ai";
              let grokModel = proxy.$storage.getUserInfo("grokModel") || "grok-3-mini-beta";
              let grokApiKey = proxy.$storage.getUserInfo("grokApiKey") || "";
              if (!grokDomain) {
                reject("无效地址");
              }
              let url = `https://${grokDomain}/v1/chat/completions`;
              let data = {
                "model": `${grokModel}`,
                "messages": [
                  {
                    role: "system",
                    content: systemRole
                  },
                  {
                    "role": "user",
                    "content": prompt
                  }
                ],
                "stream": false
              };
              let headers = {
                "Content-Type": "application/json; charset=utf-8",
                "User-Agent": `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36`
              };
              if (grokApiKey) {
                headers["Authorization"] = `Bearer ${grokApiKey}`;
              }
              _GM_xmlhttpRequest({
                method: "POST",
                url,
                headers,
                data: `${JSON.stringify(data)}`,
                responseType: "json",
                onload: function(xhr) {
                  console.log("[BBS QuickReply - Grok响应]", xhr.status, xhr.response);
                  let { status, response } = xhr;
                  let { choices, error } = response;
                  if (status !== 200) {
                    let res = JSON.parse(response);
                    let { error: err } = res;
                    reject(err.message);
                  } else {
                    if (error) {
                      reject(error.message);
                    }
                    let result = choices[0].message.content;
                    resolve(result);
                  }
                },
                onerror: function(xhr) {
                  reject(xhr.response);
                }
              });
            } else if (useAI == "ollama") {
              let ollamaDomain = proxy.$storage.getUserInfo("ollamaDomain") || "localhost:11434";
              let ollamaModel = proxy.$storage.getUserInfo("ollamaModel") || "llama2";
              let ollamaApiKey = proxy.$storage.getUserInfo("ollamaApiKey") || "";
              if (!ollamaDomain) {
                reject("无效地址");
              }
              let isLocal = /^(localhost|127\.|192\.168\.|10\.|172\.1[6-9]\.|172\.2[0-9]\.|172\.3[01]\.)/.test(ollamaDomain);
              let protocol = isLocal ? "http" : "https";
              let url = `${protocol}://${ollamaDomain}/api/chat`;
              let data = {
                "model": `${ollamaModel}`,
                "messages": [
                  {
                    role: "system",
                    content: systemRole
                  },
                  {
                    "role": "user",
                    "content": prompt
                  }
                ],
                "stream": false
              };
              let headers = {
                "Content-Type": "application/json; charset=utf-8",
                "User-Agent": `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36`
              };
              if (ollamaApiKey) {
                headers["Authorization"] = `Bearer ${ollamaApiKey}`;
              }
              _GM_xmlhttpRequest({
                method: "POST",
                url,
                headers,
                data: `${JSON.stringify(data)}`,
                responseType: "json",
                onload: function(xhr) {
                  proxy.$tools.log("[BBS QuickReply - Ollama响应]", xhr.status, xhr.response);
                  let { status, response } = xhr;
                  if (status !== 200) {
                    let errorMsg = "请求失败";
                    try {
                      let res = typeof response === "string" ? JSON.parse(response) : response;
                      let { error } = res;
                      errorMsg = typeof error === "string" ? error : error.message || JSON.stringify(error);
                    } catch (e) {
                      errorMsg = response;
                    }
                    reject(errorMsg);
                  } else {
                    let { message, error } = response;
                    if (error) {
                      let errorMsg = typeof error === "string" ? error : error.message || JSON.stringify(error);
                      reject(errorMsg);
                    } else if (message && message.content) {
                      resolve(message.content);
                    } else {
                      reject("无法解析响应内容");
                    }
                  }
                },
                onerror: function(xhr) {
                  reject(xhr.response);
                }
              });
            } else {
              reject("暂未配置AI");
            }
          });
        }
      };
    }
  };
  const _hoisted_1$2 = { class: "quickReplyBox" };
  const _hoisted_2$2 = {
    slot: "label",
    class: "quickReplyBoxTitle"
  };
  const _sfc_main$2 = {
    __name: "App",
    setup(__props) {
      const { proxy } = vue.getCurrentInstance();
      const list = vue.ref([]);
      const currentReply = vue.ref("");
      const currentPlatform = vue.ref("discuz");
      const fwin_replyLoaded = vue.ref(false);
      const submitNow = vue.ref(false);
      const enableQuickAddToMyList = vue.ref(true);
      const enableQuickAddAndShare = vue.ref(true);
      const hasEditor = vue.ref(false);
      const lastClickElement = vue.ref(false);
      const setShow = vue.ref(false);
      const useAI = vue.ref("");
      const loadingAIReply = vue.ref(false);
      const aiNameList = vue.ref({
        gemini: "Gemini",
        qianwen: "通义千问",
        kimi: "Kimi",
        chatgpt: "ChatGPT",
        deepseek: "DeepSeek",
        grok: "Grok"
      });
      const constVar = vue.ref({
        email: "",
        qq: "",
        wechat: "",
        url: "",
        base64: false
      });
      function getQuickAddSetting(key) {
        const fullKey = `${proxy.$storage.userStorageKey}.${key}`;
        const userData = proxy.$storage.getAll();
        if (!Object.prototype.hasOwnProperty.call(userData, fullKey)) {
          return true;
        }
        return userData[fullKey] === true || userData[fullKey] === "true" || userData[fullKey] === 1;
      }
      function normalizeQuickAddSetting(value) {
        return value === true || value === "true" || value === 1;
      }
      vue.onBeforeMount(() => {
        checkPlatform();
        getList();
        submitNow.value = proxy.$storage.getUserInfo("submitNow") || false;
        loadQuickAddSettings();
        useAI.value = proxy.$storage.getUserInfo("useAI") || "";
        updateConstVar();
        updateAIModel();
        proxy.$app.debug = proxy.$storage.getUserInfo("debug") || false;
        proxy.$on("dataRestored", handleDataRestored);
      });
      function handleDataRestored(data) {
        console.log("App组件接收到数据恢复事件", data);
        if (data) {
          if (data.QuickReply) {
            list.value = data.QuickReply;
            console.log("已更新快捷回复列表", list.value);
          }
          const userStorageKey = proxy.$storage.userStorageKey;
          const submitNowKey = `${userStorageKey}.submitNow`;
          const enableQuickAddToMyListKey = `${userStorageKey}.enableQuickAddToMyList`;
          const enableQuickAddAndShareKey = `${userStorageKey}.enableQuickAddAndShare`;
          const useAIKey = `${userStorageKey}.useAI`;
          const constVarKey = `${userStorageKey}.constVar`;
          if (data[submitNowKey] !== void 0) {
            submitNow.value = data[submitNowKey] || false;
            console.log("已更新提交设置", submitNow.value);
          }
          if (data[enableQuickAddToMyListKey] !== void 0) {
            enableQuickAddToMyList.value = normalizeQuickAddSetting(data[enableQuickAddToMyListKey]);
            console.log("已更新添加到我的回复列表快捷按钮设置", enableQuickAddToMyList.value);
          }
          if (data[enableQuickAddAndShareKey] !== void 0) {
            enableQuickAddAndShare.value = normalizeQuickAddSetting(data[enableQuickAddAndShareKey]);
            console.log("已更新添加到我的并分享快捷按钮设置", enableQuickAddAndShare.value);
          }
          refreshQuickAddButtons();
          if (data[useAIKey] !== void 0) {
            useAI.value = data[useAIKey] || "";
            updateAIModel();
            console.log("已更新AI模型设置", useAI.value);
          }
          if (data[constVarKey]) {
            constVar.value = data[constVarKey];
            console.log("已更新常量设置", constVar.value);
          }
          if (currentReply.value) {
            enterReply();
            console.log("已更新当前回复内容到编辑器");
          }
        }
      }
      function checkPlatform() {
        if (location.host.indexOf("nodeseek") > -1) {
          currentPlatform.value = "nodeseek";
        } else if (location.host.indexOf("v2ex") > -1) {
          currentPlatform.value = "v2ex";
        } else if (location.host.indexOf("sb.sb") > -1) {
          currentPlatform.value = "sbsb";
        } else {
          let $generator = document.head.querySelector("meta[name=generator]");
          if ($generator) {
            if ($generator.content.indexOf("Discuz") > -1) {
              currentPlatform.value = "discuz";
            } else if ($generator.content.indexOf("Discourse") > -1) {
              currentPlatform.value = "discourse";
            }
          } else {
            let $html = document.body.innerHTML;
            if ($html.indexOf("flarum-loading") > -1) {
              currentPlatform.value = "flarum";
            }
          }
        }
        proxy.$tools.log(`[BBS QuickReply] 检测到论坛平台: ${currentPlatform.value}`);
      }
      async function getList() {
        let myListStorage = proxy.$storage.get();
        const oldListEmpty = list.value.length === 0;
        list.value = myListStorage && myListStorage.length > 0 ? myListStorage : [];
        if (oldListEmpty && list.value.length > 0 || currentReply.value) {
          if (currentReply.value && !list.value.includes(currentReply.value)) {
            currentReply.value = "";
          }
          if (currentReply.value) {
            enterReply();
          }
        }
      }
      function openSet() {
        setShow.value = true;
      }
      function closeSet() {
        setShow.value = false;
      }
      function updateAIModel() {
        useAI.value = proxy.$storage.getUserInfo("useAI") || "";
        if (useAI.value) {
          let aiModel = proxy.$storage.getUserInfo(`${useAI.value}Model`);
          aiNameList.value[useAI.value] = `${useAI.value} (${aiModel})`;
        }
      }
      function updateConstVar() {
        constVar.value = proxy.$storage.getUserInfo("constVar") || constVar.value;
      }
      function updateMyList(data) {
        let myListStorage = data || [];
        list.value = myListStorage;
      }
      function loadQuickAddSettings() {
        enableQuickAddToMyList.value = getQuickAddSetting("enableQuickAddToMyList");
        enableQuickAddAndShare.value = getQuickAddSetting("enableQuickAddAndShare");
      }
      function refreshQuickAddButtons() {
        loadQuickAddSettings();
        document.querySelectorAll(".quickAddBtnGroup").forEach((element) => element.remove());
        injectQuickAddButtons();
      }
      function getPostContent() {
        let content = "";
        const contentLengthLimit = proxy.$storage.getUserInfo("contentLengthLimit") || 500;
        if (currentPlatform.value == "discuz") {
          let $postContent = document.querySelector("#post_content");
          if (!$postContent) {
            $postContent = document.querySelector(".t_fsz");
          }
          if ($postContent) {
            content = $postContent.innerText;
          }
        } else if (currentPlatform.value == "discourse") {
          let $cooked = document.querySelector(".cooked");
          if (!$cooked) {
            $cooked = document.querySelector("[data-post-id] .post-content");
          }
          if ($cooked) {
            content = $cooked.innerText;
          }
        } else if (currentPlatform.value == "nodeseek") {
          let $postContent = document.querySelector(".post-content");
          if (!$postContent) {
            $postContent = document.querySelector("[data-content]");
          }
          if ($postContent) {
            content = $postContent.innerText;
          }
        } else if (currentPlatform.value == "v2ex") {
          let $topicContent = document.querySelector(".topic_content");
          if (!$topicContent) {
            $topicContent = document.querySelector("#Main .box .cell");
          }
          if ($topicContent) {
            content = $topicContent.innerText;
          }
        } else if (currentPlatform.value == "sbsb") {
          let $postContent = document.querySelector(".topic-opening > .post-entry > .post-main .post-content");
          if (!$postContent) {
            $postContent = document.querySelector(".post-entry .post-content");
          }
          if ($postContent) {
            content = $postContent.innerText;
          }
        }
        content = content.trim().replace(/\s+/g, " ");
        if (content.length > contentLengthLimit) {
          content = content.substring(0, contentLengthLimit) + "...";
        }
        return content;
      }
      async function getAIReply() {
        let title2 = "";
        let content = "";
        if (loadingAIReply.value)
          return false;
        loadingAIReply.value = true;
        if (currentPlatform.value == "discuz") {
          title2 = document.querySelector("#thread_subject").innerText;
        } else if (currentPlatform.value == "discourse") {
          if (document.querySelector("#topic-title h1>a")) {
            title2 = document.querySelector("#topic-title h1>a").innerText;
          } else {
            title2 = document.querySelector("h1.header-title a").innerText;
          }
        } else if (currentPlatform.value == "nodeseek") {
          title2 = document.querySelector("h1>a.post-title-link").innerText;
        } else if (currentPlatform.value == "v2ex") {
          title2 = document.querySelector("#Main .header>h1").innerText;
        } else if (currentPlatform.value == "sbsb") {
          const $title = document.querySelector(".post-content-title a") || document.querySelector(".post-content-title");
          title2 = $title ? $title.innerText : "";
        }
        if (!title2) {
          proxy.$message.error("无法获取帖子标题，请检查脚本是否支持此论坛");
          loadingAIReply.value = false;
          return false;
        }
        content = getPostContent();
        if (!content) {
          proxy.$message.warning("无法获取帖子内容，将仅使用标题生成回复");
        }
        proxy.$tools.log("[BBS QuickReply - 正在调用AI接口]");
        proxy.$tools.log("帖子标题:", title2);
        proxy.$tools.log("帖子正文内容:", content);
        proxy.$tools.log("当前论坛平台:", currentPlatform.value);
        await proxy.$api.getAIReply(title2, content).then((res) => {
          currentReply.value = res;
          enterReply();
        }).catch((err) => {
          proxy.$message.error(err);
        }).finally(() => {
          loadingAIReply.value = false;
        });
      }
      function enterPostReply() {
        let $postmessage = document.querySelector("#postmessage");
        $postmessage.value = currentReply.value;
      }
      function enterEditorReply() {
        let $editorTextarea = document.querySelector("#e_textarea");
        let $editorIframe = document.querySelector("#e_iframe").contentWindow.document.body;
        $editorIframe.style.background = "";
        $editorIframe.innerHTML = currentReply.value || window.bbcode2html(`${$editorTextarea.value}`);
      }
      function fastreBindClick() {
        document.querySelector("body").addEventListener(
          "click",
          (e) => {
            let theElement = `fastre&${e.target.href}`;
            if (lastClickElement.value != theElement && e.target.className == "fastre") {
              lastClickElement.value = theElement;
              fwin_replyLoaded.value = false;
            }
          },
          true
        );
      }
      function replyfastBindClick() {
        document.querySelector("body").addEventListener(
          "click",
          (e) => {
            let theElement = `replyfast&${e.target.href}`;
            if (lastClickElement.value != theElement && e.target.className == "replyfast") {
              lastClickElement.value = theElement;
              fwin_replyLoaded.value = false;
            }
          },
          true
        );
      }
      function flbcBindClick() {
        document.querySelector("body").addEventListener(
          "click",
          (e) => {
            let theElement = `flbc&${e.target.href}`;
            if (lastClickElement.value != theElement && e.target.className == "flbc") {
              lastClickElement.value = theElement;
              fwin_replyLoaded.value = false;
            }
          },
          true
        );
      }
      function checkEditor() {
        hasEditor.value = document.querySelector("#e_iframe");
      }
      function postReplyMutationObserver() {
        let mos = new MutationObserver(function(mutations, observer) {
          for (const mutation in mutations) {
            if (Object.hasOwnProperty.call(mutations, mutation)) {
              const element = mutations[mutation];
              if (element.target.id == "subjecthide") {
                fwin_replyLoaded.value = true;
              }
            }
          }
        });
        if (document.querySelector("#append_parent")) {
          mos.observe(document.querySelector("#append_parent"), {
            attributes: true,
            childList: true,
            subtree: true
          });
        }
      }
      function enterReply() {
        currentReply.value = currentReply.value.replace("{email}", constVar.value.base64 ? proxy.$tools.encodeStr(constVar.value.email) : constVar.value.email);
        currentReply.value = currentReply.value.replace("{qq}", constVar.value.base64 ? proxy.$tools.encodeStr(constVar.value.qq) : constVar.value.qq);
        currentReply.value = currentReply.value.replace("{wechat}", constVar.value.base64 ? proxy.$tools.encodeStr(constVar.value.wechat) : constVar.value.wechat);
        currentReply.value = currentReply.value.replace("{url}", constVar.value.base64 ? proxy.$tools.encodeStr(constVar.value.url) : constVar.value.url);
        if (fwin_replyLoaded.value) {
          enterPostReply();
        } else if (hasEditor.value) {
          enterEditorReply();
        } else if (currentPlatform.value == "nodeseek") {
          enterMarkdownItReply();
        } else if (currentPlatform.value == "discourse") {
          enterDiscourseEmberReply();
        } else if (currentPlatform.value == "v2ex") {
          enterReplyContentReply();
        } else if (currentPlatform.value == "flarum") {
          enterFlarumTextEditorReply();
        } else if (currentPlatform.value == "sbsb") {
          enterSbReply();
        } else {
          enterFastPostReply();
        }
      }
      function enterMarkdownItReply() {
        _unsafeWindow.codemirrorInstance && _unsafeWindow.codemirrorInstance.setValue && _unsafeWindow.codemirrorInstance.setValue(currentReply.value);
        if (submitNow.value && !useAI.value && currentReply.value) {
          document.querySelector(".md-editor button.submit").click();
        }
      }
      function getDiscoursePageContext() {
        const pageWindow = typeof _unsafeWindow === "undefined" ? window : _unsafeWindow;
        const ctx = { composer: null, appEvents: null, textarea: null, richEditor: null };
        try {
          const container = pageWindow.Discourse && pageWindow.Discourse.__container__;
          if (container && typeof container.lookup === "function") {
            ctx.composer = container.lookup("service:composer");
            ctx.appEvents = container.lookup("service:app-events");
          }
        } catch (err) {
          proxy.$tools.log("[Discourse] 获取页面服务失败", err);
        }
        ctx.textarea = document.querySelector("#reply-control textarea.d-editor-input");
        ctx.richEditor = document.querySelector("#reply-control .ProseMirror.d-editor-input");
        return ctx;
      }
      function writeDiscourseReplyByModel(ctx, text) {
        const model = ctx.composer && ctx.composer.model;
        if (!model || typeof model.set !== "function") {
          return false;
        }
        if (model.composeState != "open" && model.composeState != "fullscreen") {
          return false;
        }
        model.set("reply", text);
        if (typeof ctx.composer.typed === "function") {
          ctx.composer.typed();
        }
        return true;
      }
      function writeDiscourseReplyByDom(ctx, text) {
        if (ctx.textarea) {
          const setValue = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value");
          if (!setValue || !setValue.set) {
            return false;
          }
          ctx.textarea.focus();
          setValue.set.call(ctx.textarea, text);
          ctx.textarea.dispatchEvent(new Event("input", { bubbles: true }));
          ctx.textarea.dispatchEvent(new Event("change", { bubbles: true }));
          return true;
        }
        if (ctx.richEditor) {
          ctx.richEditor.focus();
          document.execCommand("selectAll", false, null);
          document.execCommand("insertText", false, text);
          return true;
        }
        return false;
      }
      function writeDiscourseReply(ctx, text) {
        return writeDiscourseReplyByModel(ctx, text) || writeDiscourseReplyByDom(ctx, text);
      }
      function clickDiscourseSubmit() {
        const $submit = document.querySelector("#reply-control .submit-panel button.btn-primary.create") || document.querySelector("#reply-control .submit-panel button.btn.create") || document.querySelector("#reply-control button.create");
        if (!$submit || $submit.classList.contains("disabled") || $submit.disabled) {
          return false;
        }
        $submit.click();
        return true;
      }
      function discourseDelay(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
      }
      let discourseEntering = false;
      async function enterDiscourseEmberReply() {
        const replyText = currentReply.value;
        if (!replyText || discourseEntering) {
          return;
        }
        discourseEntering = true;
        try {
          let ctx = getDiscoursePageContext();
          let entered = writeDiscourseReply(ctx, replyText);
          for (let i = 0; !entered && i < 34; i++) {
            await discourseDelay(150);
            ctx = getDiscoursePageContext();
            entered = writeDiscourseReply(ctx, replyText);
          }
          if (!entered) {
            proxy.$tools.log("[Discourse] 未找到可用的回复框，插入失败");
            proxy.$message.warning("未找到回复框，请先点击回帖的“回复”按钮打开编辑框");
            return;
          }
          if (submitNow.value && !useAI.value && currentReply.value) {
            if (!clickDiscourseSubmit()) {
              proxy.$message.warning("回复框已填写，但提交按钮尚不可用，请稍后重试");
              return;
            }
            currentReply.value = "";
          }
        } catch (err) {
          proxy.$tools.log("[Discourse] 插入回帖异常", err);
          proxy.$message.error("插入回帖失败：" + (err.message || err));
        } finally {
          discourseEntering = false;
        }
      }
      function enterReplyContentReply() {
        let $replyContent = document.querySelector("textarea#reply_content");
        if ($replyContent) {
          $replyContent.value = currentReply.value;
        }
        if (submitNow.value && !useAI.value && currentReply.value) {
          document.querySelector('#reply-box input[type="submit"]').click();
          currentReply.value = "";
        }
      }
      function enterFlarumTextEditorReply() {
        let $textEditor = document.querySelector("textarea.FormControl.TextEditor-editor");
        if ($textEditor) {
          $textEditor.value = currentReply.value;
          $textEditor.dispatchEvent(new Event("change"));
        }
        if (submitNow.value && !useAI.value && currentReply.value) {
          document.querySelector(".item-submit button.Button").click();
          currentReply.value = "";
        }
      }
      function enterSbReply() {
        if (!currentReply.value) {
          return;
        }
        const $panel = document.querySelector("#reply.reply-panel") || document.querySelector(".reply-inline .reply-panel") || document.querySelector(".reply-panel");
        const $textarea = $panel && $panel.querySelector("textarea[name=body], textarea[name=content], textarea[data-composer-lite]") || document.querySelector("textarea[name=body], textarea[name=content], textarea[data-composer-lite]");
        if (!$textarea) {
          return;
        }
        const pageWindow = typeof _unsafeWindow === "undefined" ? window : _unsafeWindow;
        const composer = pageWindow.bbs1Composer;
        if (composer && typeof composer.set === "function") {
          composer.set($textarea, currentReply.value);
        } else {
          $textarea.value = currentReply.value;
          $textarea.dispatchEvent(new Event("input", { bubbles: true }));
          $textarea.dispatchEvent(new Event("change", { bubbles: true }));
        }
        if (submitNow.value && !useAI.value && currentReply.value) {
          const $form = $textarea.closest("form");
          const $submit = $form ? [...$form.querySelectorAll("button, input[type=submit]")].find(($btn) => $btn.type === "submit") : null;
          if ($submit) {
            $submit.click();
          } else if ($form && $form.requestSubmit) {
            $form.requestSubmit();
          }
          currentReply.value = "";
        }
      }
      function enterFastPostReply() {
        try {
          let $fastpostmessage = document.querySelector(
            "#fastpostmessage"
          );
          $fastpostmessage.style.background = "";
          $fastpostmessage.value = currentReply.value;
          if (submitNow.value && !useAI.value && currentReply.value) {
            document.querySelector("button#fastpostsubmit").click();
          }
        } catch (err) {
          console.log("请检查发帖权限！");
        }
      }
      const title = vue.computed(() => {
        return `${proxy.$app.getName()}`;
      });
      const tips = vue.computed(() => {
        return `${proxy.$app.getName()}，控制面板：
- 分享、收藏更多精彩回帖；
- 登录账号（登录后可打开脚本菜单同步你的回帖，在任何设备上恢复并使用）；
- AI及更多功能，请点击设置图标开启或关闭；`;
      });
      function getReplyContent(replyElement) {
        let content = "";
        if (currentPlatform.value == "discuz") {
          let $postMessage = replyElement.querySelector('[id^="postmessage_"]');
          if (!$postMessage) {
            $postMessage = replyElement.querySelector(".t_fswillem");
          }
          if ($postMessage) {
            content = $postMessage.innerText;
          }
        } else if (currentPlatform.value == "discourse") {
          let $cooked = replyElement.querySelector(".cooked");
          if ($cooked) {
            content = $cooked.innerText;
          }
        } else if (currentPlatform.value == "nodeseek") {
          let $postContent = replyElement.querySelector(".post-content");
          if ($postContent) {
            content = $postContent.innerText;
          }
        } else if (currentPlatform.value == "v2ex") {
          let $replyBody = replyElement.querySelector(".reply_content");
          if (!$replyBody) {
            $replyBody = replyElement.querySelector(".cell");
          }
          if ($replyBody) {
            content = $replyBody.innerText;
          }
        } else if (currentPlatform.value == "flarum") {
          let $postBody = replyElement.querySelector(".Post-body");
          if (!$postBody) {
            $postBody = replyElement.querySelector(".Post-body-content");
          }
          if (!$postBody) {
            $postBody = replyElement.querySelector(".CommentPost-content");
          }
          if ($postBody) {
            content = $postBody.innerText;
          }
        } else if (currentPlatform.value == "sbsb") {
          let $postContent = replyElement.querySelector(".post-main .post-content");
          if (!$postContent) {
            $postContent = replyElement.querySelector(".post-content");
          }
          if ($postContent) {
            content = $postContent.innerText;
          }
        }
        return content.trim();
      }
      async function addToMyList(replyContent) {
        if (!replyContent) {
          proxy.$message.error("无法获取回复内容");
          return;
        }
        if (list.value.includes(replyContent)) {
          proxy.$message.warning("该回复已在列表中");
          return;
        }
        list.value.push(replyContent);
        proxy.$storage.set(list.value);
        proxy.$message.success("已添加到我的回复列表");
        proxy.$tools.log("[BBS QuickReply - 添加回复到列表]", replyContent);
      }
      async function addToMyListAndShare(replyContent) {
        if (!replyContent) {
          proxy.$message.error("无法获取回复内容");
          return;
        }
        try {
          await proxy.$confirm(
            "确认后会将该回复添加到我的回复列表，并分享给网友，是否继续？",
            "添加并分享确认",
            {
              confirmButtonText: "确认分享",
              cancelButtonText: "取消",
              type: "warning"
            }
          );
        } catch (err) {
          proxy.$tools.log("[BBS QuickReply - 取消添加并分享回复]", replyContent);
          return;
        }
        if (!list.value.includes(replyContent)) {
          list.value.push(replyContent);
          proxy.$storage.set(list.value);
        }
        try {
          const res = await proxy.$api.replyInsert(replyContent);
          proxy.$message.success("已添加到我的回复并分享成功");
          proxy.$tools.log("[BBS QuickReply - 添加并分享回复]", replyContent, res);
        } catch (err) {
          proxy.$message.error("分享失败: " + (err.message || err));
          proxy.$tools.log("[BBS QuickReply - 分享失败]", err);
        }
      }
      function createQuickAddButtonGroup(replyContent) {
        if (!enableQuickAddToMyList.value && !enableQuickAddAndShare.value) {
          return null;
        }
        const $btnGroup = document.createElement("div");
        $btnGroup.className = "quickAddBtnGroup";
        $btnGroup.style.cssText = "margin-top: 8px; display: none !important; gap: 8px; flex-wrap: wrap;";
        if (enableQuickAddToMyList.value) {
          const $addBtn = document.createElement("button");
          $addBtn.textContent = "➕ 添加到我的";
          $addBtn.title = "BBS QuickReply - 添加到我的回复";
          $addBtn.className = "btn btn-sm btn-info quickAddBtn";
          $addBtn.style.cssText = "padding: 4px 12px; font-size: 12px; cursor: pointer; background-color: #409EFF; color: white; border: none; border-radius: 3px; font-weight: normal;";
          $addBtn.onclick = () => addToMyList(replyContent);
          $btnGroup.appendChild($addBtn);
        }
        if (enableQuickAddAndShare.value) {
          const $addShareBtn = document.createElement("button");
          $addShareBtn.textContent = "⭐ 添加到我的并分享";
          $addShareBtn.title = "BBS QuickReply - 添加到我的回复并分享给网友";
          $addShareBtn.className = "btn btn-sm btn-success quickAddShareBtn";
          $addShareBtn.style.cssText = "padding: 4px 12px; font-size: 12px; cursor: pointer; background-color: #67C23A; color: white; border: none; border-radius: 3px; font-weight: normal;";
          $addShareBtn.onclick = () => addToMyListAndShare(replyContent);
          $btnGroup.appendChild($addShareBtn);
        }
        return $btnGroup;
      }
      function injectQuickAddButtons() {
        proxy.$tools.log(`[BBS QuickReply - injectQuickAddButtons] 当前平台: ${currentPlatform.value}`);
        if (currentPlatform.value == "flarum") {
          const allArticles = document.querySelectorAll("article");
          const allPostBodies = document.querySelectorAll(".Post-body");
          proxy.$tools.log(`[Flarum 诊断] 当前页面中有 ${allArticles.length} 个 article, ${allPostBodies.length} 个 .Post-body`);
          for (let i = 0; i < Math.min(3, allArticles.length); i++) {
            proxy.$tools.log(`[Flarum 诊断] article ${i}:`, allArticles[i].className, allArticles[i].innerHTML.substring(0, 100));
          }
        }
        if (currentPlatform.value == "discuz") {
          const $replies = document.querySelectorAll('#postlist > div[id^="post_"]');
          $replies.forEach((replyElement) => {
            if (replyElement.querySelector(".quickAddBtnGroup")) {
              return;
            }
            let $postMessage = replyElement.querySelector('[id^="postmessage_"]');
            if (!$postMessage) {
              $postMessage = replyElement.querySelector(".t_fswillem");
            }
            if ($postMessage) {
              const replyContent = getReplyContent(replyElement);
              const $btnGroup = createQuickAddButtonGroup(replyContent);
              if (!$btnGroup) {
                return;
              }
              $postMessage.appendChild($btnGroup);
              replyElement.addEventListener("mouseenter", () => {
                $btnGroup.style.display = "flex";
              });
              replyElement.addEventListener("mouseleave", () => {
                $btnGroup.style.display = "none";
              });
            }
          });
        } else if (currentPlatform.value == "nodeseek") {
          const $replies = document.querySelectorAll("li.content-item");
          $replies.forEach((replyElement) => {
            if (replyElement.querySelector(".quickAddBtnGroup")) {
              return;
            }
            const $postContent = replyElement.querySelector(".post-content");
            if ($postContent) {
              const replyContent = getReplyContent(replyElement);
              const $btnGroup = createQuickAddButtonGroup(replyContent);
              if (!$btnGroup) {
                return;
              }
              $postContent.appendChild($btnGroup);
              replyElement.addEventListener("mouseenter", () => {
                $btnGroup.style.display = "flex";
              });
              replyElement.addEventListener("mouseleave", () => {
                $btnGroup.style.display = "none";
              });
            }
          });
        } else if (currentPlatform.value == "discourse") {
          const $replies = document.querySelectorAll('#topic .topic-post:not([data-post-number="1"]), .topic-post:not([data-post-number="1"])');
          $replies.forEach((replyElement) => {
            if (replyElement.getAttribute("data-post-number") === "1") {
              return;
            }
            if (replyElement.querySelector(".quickAddBtnGroup")) {
              return;
            }
            let $postContent = replyElement.querySelector(".topic-body .cooked");
            if (!$postContent) {
              $postContent = replyElement.querySelector(".cooked");
            }
            if (!$postContent) {
              $postContent = replyElement.querySelector(".post__contents, .contents");
            }
            if ($postContent) {
              const replyContent = getReplyContent(replyElement);
              const $btnGroup = createQuickAddButtonGroup(replyContent);
              if (!$btnGroup) {
                return;
              }
              $postContent.appendChild($btnGroup);
              replyElement.addEventListener("mouseenter", () => {
                $btnGroup.style.display = "flex";
              });
              replyElement.addEventListener("mouseleave", () => {
                $btnGroup.style.display = "none";
              });
            }
          });
        } else if (currentPlatform.value == "v2ex") {
          const $replies = document.querySelectorAll('div.cell[id^="r_"]');
          proxy.$tools.log(`[V2EX] 找到 ${$replies.length} 条回复`);
          $replies.forEach((replyElement, index) => {
            if (replyElement.querySelector(".quickAddBtnGroup")) {
              return;
            }
            let $replyContent = replyElement.querySelector(".reply_content");
            if (!$replyContent) {
              $replyContent = replyElement.querySelector('[class*="reply"]');
            }
            if (!$replyContent) {
              $replyContent = replyElement.querySelector(".cell");
            }
            if ($replyContent) {
              const replyContent = getReplyContent(replyElement);
              const $btnGroup = createQuickAddButtonGroup(replyContent);
              if (!$btnGroup) {
                return;
              }
              $replyContent.appendChild($btnGroup);
              replyElement.addEventListener("mouseenter", () => {
                $btnGroup.style.display = "flex";
              });
              replyElement.addEventListener("mouseleave", () => {
                $btnGroup.style.display = "none";
              });
            }
          });
        } else if (currentPlatform.value == "flarum") {
          const $postBodies = document.querySelectorAll(".Post-body");
          proxy.$tools.log(`[Flarum] 找到 ${$postBodies.length} 条帖子`);
          $postBodies.forEach((postBodyElement, index) => {
            if (index === 0) {
              return;
            }
            let replyElement = postBodyElement.closest("article");
            if (!replyElement) {
              replyElement = postBodyElement.closest('div[class*="Post"]');
            }
            if (!replyElement) {
              return;
            }
            if (replyElement.querySelector(".quickAddBtnGroup")) {
              return;
            }
            const replyContent = getReplyContent(replyElement);
            const $btnGroup = createQuickAddButtonGroup(replyContent);
            if (!$btnGroup) {
              return;
            }
            postBodyElement.appendChild($btnGroup);
            replyElement.addEventListener("mouseenter", () => {
              $btnGroup.style.display = "flex";
            });
            replyElement.addEventListener("mouseleave", () => {
              $btnGroup.style.display = "none";
            });
          });
        } else if (currentPlatform.value == "sbsb") {
          const $replies = document.querySelectorAll(".post-list .post-item[data-reply-no]");
          proxy.$tools.log(`[sb.sb] 找到 ${$replies.length} 条回复`);
          $replies.forEach((replyElement) => {
            if (replyElement.querySelector(".quickAddBtnGroup")) {
              return;
            }
            const $postContent = replyElement.querySelector(".post-main .post-content") || replyElement.querySelector(".post-content");
            if (!$postContent) {
              return;
            }
            const replyContent = getReplyContent(replyElement);
            const $btnGroup = createQuickAddButtonGroup(replyContent);
            if (!$btnGroup) {
              return;
            }
            $postContent.appendChild($btnGroup);
            replyElement.addEventListener("mouseenter", () => {
              $btnGroup.style.display = "flex";
            });
            replyElement.addEventListener("mouseleave", () => {
              $btnGroup.style.display = "none";
            });
          });
        }
      }
      vue.onMounted(() => {
        checkEditor();
        postReplyMutationObserver();
        injectQuickAddButtons();
        enterReply();
        fastreBindClick();
        replyfastBindClick();
        flbcBindClick();
        const observer = new MutationObserver(() => {
          injectQuickAddButtons();
        });
        observer.observe(document.body, {
          childList: true,
          subtree: true
        });
      });
      vue.watch(fwin_replyLoaded, (n) => {
        if (currentPlatform.value !== "discuz") {
          return;
        }
        if (n) {
          let $floatlayout_reply = document.querySelector(
            "#floatlayout_reply"
          );
          if (!$floatlayout_reply) {
            proxy.$tools.log("[BBS QuickReply] 未找到 #floatlayout_reply，跳过挂载");
            return;
          }
          $floatlayout_reply.insertBefore(
            proxy.$el,
            $floatlayout_reply.childNodes[0]
          );
          enterPostReply();
        } else {
          let $fastposteditor = document.querySelector(
            "#fastposteditor"
          );
          if (!$fastposteditor) {
            proxy.$tools.log("[BBS QuickReply] 未找到 #fastposteditor，跳过挂载");
            return;
          }
          $fastposteditor.insertBefore(
            proxy.$el,
            $fastposteditor.childNodes[0]
          );
        }
      });
      return (_ctx, _cache) => {
        const _component_el_option = vue.resolveComponent("el-option");
        const _component_el_select = vue.resolveComponent("el-select");
        const _component_el_form_item = vue.resolveComponent("el-form-item");
        const _component_el_button = vue.resolveComponent("el-button");
        const _component_el_button_group = vue.resolveComponent("el-button-group");
        const _component_el_form = vue.resolveComponent("el-form");
        const _component_app_set = vue.resolveComponent("app-set");
        const _component_el_icon = vue.resolveComponent("el-icon");
        const _component_el_link = vue.resolveComponent("el-link");
        const _component_el_divider = vue.resolveComponent("el-divider");
        const _component_el_dialog = vue.resolveComponent("el-dialog");
        return vue.openBlock(), vue.createElementBlock("div", _hoisted_1$2, [
          vue.createVNode(vue.Transition, { name: "el-fade-in-linear" }, {
            default: vue.withCtx(() => [
              vue.createVNode(_component_el_form, {
                inline: true,
                class: "reply-form-inline"
              }, {
                default: vue.withCtx(() => [
                  vue.createVNode(_component_el_form_item, null, {
                    default: vue.withCtx(() => [
                      vue.createElementVNode("div", _hoisted_2$2, vue.toDisplayString(`${vue.unref(title)}: `), 1),
                      vue.createVNode(_component_el_select, {
                        modelValue: vue.unref(currentReply),
                        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => vue.isRef(currentReply) ? currentReply.value = $event : null),
                        placeholder: "请选择",
                        "no-data-text": "这里啥都没有...",
                        onChange: enterReply
                      }, {
                        default: vue.withCtx(() => [
                          (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(vue.unref(list), (item, index) => {
                            return vue.openBlock(), vue.createBlock(_component_el_option, {
                              key: index,
                              label: item,
                              value: item
                            }, null, 8, ["label", "value"]);
                          }), 128))
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  vue.createVNode(_component_el_form_item, null, {
                    default: vue.withCtx(() => [
                      vue.createVNode(_component_el_button_group, null, {
                        default: vue.withCtx(() => [
                          vue.createVNode(_component_el_button, {
                            type: "primary",
                            class: "btnQuickReplySet",
                            icon: "tools",
                            onClick: openSet,
                            title: vue.unref(tips)
                          }, null, 8, ["title"]),
                          vue.unref(useAI) != "" ? (vue.openBlock(), vue.createBlock(_component_el_button, {
                            key: 0,
                            type: "success",
                            class: "btnQuickReplySet",
                            loading: vue.unref(loadingAIReply),
                            icon: "magicStick",
                            onClick: getAIReply,
                            title: `正在由【${vue.unref(aiNameList)[vue.unref(useAI)]}】为你提供创意回帖

Tips：使用AI就像开盲盒，请准备好是否接受结果再提交`
                          }, null, 8, ["loading", "title"])) : vue.createCommentVNode("", true)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          vue.createVNode(_component_el_dialog, {
            modelValue: vue.unref(setShow),
            "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => vue.isRef(setShow) ? setShow.value = $event : null),
            onClose: closeSet,
            title: _ctx.$app.getName(),
            width: "96%",
            "show-close": true,
            "destroy-on-close": "",
            "append-to-body": ""
          }, {
            default: vue.withCtx(() => [
              vue.createVNode(_component_app_set, {
                ref: "setPanel",
                onUpdateMyList: updateMyList,
                onUpdateConstVar: updateConstVar,
                onUpdateAIModel: updateAIModel,
                onUpdateQuickAddSettings: refreshQuickAddButtons
              }, null, 512)
            ]),
            footer: vue.withCtx(() => [
              vue.createVNode(_component_el_link, {
                type: "info",
                href: "https://github.com/bmqy/bbs_quickreply",
                title: "点个Star，支持下吧",
                target: "_blank"
              }, {
                default: vue.withCtx(() => [
                  vue.createVNode(_component_el_icon, null, {
                    default: vue.withCtx(() => [
                      vue.createVNode(vue.unref(ElementPlusIconsVue.StarFilled))
                    ]),
                    _: 1
                  }),
                  _cache[2] || (_cache[2] = vue.createTextVNode(" Star "))
                ]),
                _: 1
              }),
              vue.createVNode(_component_el_divider, { direction: "vertical" }),
              vue.createVNode(_component_el_link, {
                type: "info",
                href: "https://github.com/bmqy/bbs_quickreply?tab=readme-ov-file#%E6%9B%B4%E6%96%B0%E6%97%A5%E5%BF%97",
                title: "更新日志",
                target: "_blank"
              }, {
                default: vue.withCtx(() => [
                  vue.createTextVNode(vue.toDisplayString(`ver: ${_ctx.$app.getVersion()}`), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["modelValue", "title"])
        ]);
      };
    }
  };
  const App = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-9b3e4bc3"]]);
  const _hoisted_1$1 = { class: "margin-left" };
  const _hoisted_2$1 = { class: "margin-left" };
  const _hoisted_3$1 = { class: "form-tip" };
  const _hoisted_4$1 = { class: "form-tip" };
  const _hoisted_5$1 = { class: "margin-left" };
  const _sfc_main$1 = {
    __name: "Login",
    emits: ["onSuccess", "onClose"],
    setup(__props, { emit: __emit }) {
      const { proxy } = vue.getCurrentInstance();
      const checkName = (rule, value, callback) => {
        if (!/[0-9a-zA-Z@\.]{5,20}/.test(value)) {
          callback('用户名5-20，只能包含字母、数字、"."、"@"等');
        }
        callback();
      };
      const checkPassword = (rule, value, callback) => {
        if (!/[0-9a-zA-Z\.\-_]{2,20}/.test(value)) {
          callback('密码2-20，只能包含字母、数字、"."、"-"、"_"等');
        }
        callback();
      };
      const checkRePassword = (rule, value, callback) => {
        if (value !== loginForm.value.password) {
          callback("两次密码不一致");
        }
        callback();
      };
      const checkWebDAVUrl = (rule, value, callback) => {
        if (!value) {
          callback("WebDAV 服务器地址不能为空");
          return;
        }
        const urlPattern = /^https?:\/\/.+/i;
        if (!urlPattern.test(value)) {
          callback("请输入有效的 WebDAV 服务器地址，以 http:// 或 https:// 开头");
        }
        callback();
      };
      const loginType = vue.ref("account");
      const registerFormRef = vue.ref();
      const formMode = vue.ref(1);
      const registerRules = vue.ref({
        username: [
          { required: true, message: "用户名不能为空", trigger: "blur" },
          { validator: checkName, trigger: "blur" }
        ],
        password: [
          { required: true, message: "密码不能为空", trigger: "blur" },
          { validator: checkPassword, trigger: "blur" }
        ],
        rePassword: [
          { required: true, message: "确认密码不能为空", trigger: "blur" },
          { validator: checkRePassword, trigger: "blur" }
        ]
      });
      const loginFormRef = vue.ref();
      const loginForm = vue.ref({
        username: "",
        password: "",
        rePassword: ""
      });
      const loginRules = vue.ref({
        username: [
          { required: true, message: "用户名不能为空", trigger: "blur" },
          { validator: checkName, trigger: "blur" }
        ],
        password: [
          { required: true, message: "密码不能为空", trigger: "blur" },
          { validator: checkPassword, trigger: "blur" }
        ]
      });
      const webdavFormRef = vue.ref();
      const webdavForm = vue.ref({
        url: "",
        username: "",
        password: ""
      });
      const webdavLoading = vue.ref(false);
      const webdavRules = vue.ref({
        url: [
          { required: true, message: "WebDAV 服务器地址不能为空", trigger: "blur" },
          { validator: checkWebDAVUrl, trigger: "blur" }
        ],
        username: [
          { required: true, message: "用户名不能为空", trigger: "blur" }
        ],
        password: [
          { required: true, message: "密码不能为空", trigger: "blur" }
        ]
      });
      const emit = __emit;
      const loginSuccess = (res) => {
        proxy.$storage.setUserInfo("userId", res.data.userId);
        emit("onSuccess");
      };
      const webdavLoginSuccess = () => {
        const webdavConfig = {
          enabled: true,
          url: webdavForm.value.url,
          username: webdavForm.value.username,
          password: webdavForm.value.password
        };
        proxy.$storage.setUserInfo("webdavConfig", webdavConfig);
        proxy.$storage.setUserInfo("userId", "webdav_user");
        emit("onSuccess");
      };
      const loginOnSubmit = () => {
        loginFormRef.value.validate(async (valid, fields) => {
          if (valid) {
            proxy.$api.login(loginForm.value).then((res) => {
              if (res.code != 0) {
                proxy.$message.error(res.message);
                return false;
              }
              loginSuccess(res);
            }).catch((err) => {
              proxy.$message.error(err.message);
            });
          }
        });
      };
      const registerOnSubmit = () => {
        registerFormRef.value.validate(async (valid, fields) => {
          if (valid) {
            proxy.$api.register(loginForm.value).then((res) => {
              if (res.code != 0) {
                proxy.$message.error(res.message);
                return false;
              }
              loginSuccess(res);
            }).catch((err) => {
              proxy.$message.error(err.message);
            });
          }
        });
      };
      const webdavLoginOnSubmit = () => {
        webdavFormRef.value.validate(async (valid, fields) => {
          if (valid) {
            webdavLoading.value = true;
            try {
              await testWebDAVConnection();
              webdavLoginSuccess();
              proxy.$message.success("WebDAV 登录成功");
            } catch (error) {
              proxy.$message.error("WebDAV 登录失败: " + error.message);
            } finally {
              webdavLoading.value = false;
            }
          }
        });
      };
      const testWebDAVConnection = () => {
        return new Promise((resolve, reject) => {
          _GM_xmlhttpRequest({
            method: "PROPFIND",
            // 使用 PROPFIND 更适合检测 WebDAV 服务器
            url: webdavForm.value.url,
            headers: {
              "Authorization": "Basic " + btoa(webdavForm.value.username + ":" + webdavForm.value.password),
              "Depth": "0",
              "Content-Type": "application/xml"
            },
            data: '<?xml version="1.0" encoding="utf-8"?><propfind xmlns="DAV:"><prop><resourcetype/></prop></propfind>',
            timeout: 15e3,
            // 增加到15秒超时时间
            onload: function(response) {
              console.log("WebDAV 响应:", response.status, response);
              if (response.status >= 200 && response.status < 300 || response.status === 207) {
                resolve(true);
              } else if (response.status === 401) {
                reject(new Error("认证失败：用户名或密码错误"));
              } else if (response.status === 404) {
                reject(new Error("服务器地址错误：请确认输入了正确的WebDAV路径 (例如: https://dav.jianguoyun.com/dav/)"));
              } else {
                reject(new Error(`连接失败: 状态码 ${response.status}，请检查服务器地址和认证信息`));
              }
            },
            onerror: function(error) {
              console.error("WebDAV连接错误:", error);
              reject(new Error("连接失败：无法连接到服务器，请检查URL是否正确或网络是否通畅"));
            },
            ontimeout: function() {
              reject(new Error("连接超时：请检查网络或服务器地址"));
            }
          });
        });
      };
      const close = () => {
        emit("onClose");
      };
      return (_ctx, _cache) => {
        const _component_el_tab_pane = vue.resolveComponent("el-tab-pane");
        const _component_el_tabs = vue.resolveComponent("el-tabs");
        const _component_el_input = vue.resolveComponent("el-input");
        const _component_el_form_item = vue.resolveComponent("el-form-item");
        const _component_el_button = vue.resolveComponent("el-button");
        const _component_el_space = vue.resolveComponent("el-space");
        const _component_el_form = vue.resolveComponent("el-form");
        const _component_el_text = vue.resolveComponent("el-text");
        return vue.openBlock(), vue.createElementBlock("div", null, [
          vue.createVNode(_component_el_tabs, {
            modelValue: loginType.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => loginType.value = $event),
            class: "login-tabs"
          }, {
            default: vue.withCtx(() => [
              vue.createVNode(_component_el_tab_pane, {
                label: "账号登录",
                name: "account"
              }),
              vue.createVNode(_component_el_tab_pane, {
                label: "WebDAV",
                name: "webdav"
              })
            ]),
            _: 1
          }, 8, ["modelValue"]),
          loginType.value === "account" && formMode.value === 1 ? (vue.openBlock(), vue.createBlock(_component_el_form, {
            key: 0,
            ref_key: "loginFormRef",
            ref: loginFormRef,
            model: loginForm.value,
            rules: loginRules.value,
            "label-width": "120px"
          }, {
            default: vue.withCtx(() => [
              vue.createVNode(_component_el_form_item, {
                label: "用户名：",
                prop: "username",
                required: ""
              }, {
                default: vue.withCtx(() => [
                  vue.createVNode(_component_el_input, {
                    modelValue: loginForm.value.username,
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => loginForm.value.username = $event)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              vue.createVNode(_component_el_form_item, {
                label: "密码：",
                prop: "password",
                required: ""
              }, {
                default: vue.withCtx(() => [
                  vue.createVNode(_component_el_input, {
                    modelValue: loginForm.value.password,
                    "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => loginForm.value.password = $event),
                    type: "password",
                    "show-password": ""
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              vue.createVNode(_component_el_form_item, null, {
                default: vue.withCtx(() => [
                  vue.createVNode(_component_el_button, {
                    type: "primary",
                    onClick: loginOnSubmit
                  }, {
                    default: vue.withCtx(() => _cache[11] || (_cache[11] = [
                      vue.createTextVNode("登录")
                    ])),
                    _: 1
                  }),
                  vue.createElementVNode("div", _hoisted_1$1, [
                    vue.createVNode(_component_el_space, null, {
                      default: vue.withCtx(() => [
                        vue.createVNode(_component_el_button, {
                          type: "primary",
                          text: "",
                          onClick: _cache[3] || (_cache[3] = ($event) => formMode.value = 0)
                        }, {
                          default: vue.withCtx(() => _cache[12] || (_cache[12] = [
                            vue.createTextVNode("注册")
                          ])),
                          _: 1
                        }),
                        vue.createVNode(_component_el_button, {
                          type: "primary",
                          text: "",
                          onClick: close
                        }, {
                          default: vue.withCtx(() => _cache[13] || (_cache[13] = [
                            vue.createTextVNode("关闭")
                          ])),
                          _: 1
                        })
                      ]),
                      _: 1
                    })
                  ])
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["model", "rules"])) : vue.createCommentVNode("", true),
          loginType.value === "account" && formMode.value === 0 ? (vue.openBlock(), vue.createBlock(_component_el_form, {
            key: 1,
            ref_key: "registerFormRef",
            ref: registerFormRef,
            model: loginForm.value,
            rules: registerRules.value,
            "label-width": "120px"
          }, {
            default: vue.withCtx(() => [
              vue.createVNode(_component_el_form_item, {
                label: "用户名：",
                prop: "username",
                required: ""
              }, {
                default: vue.withCtx(() => [
                  vue.createVNode(_component_el_input, {
                    modelValue: loginForm.value.username,
                    "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => loginForm.value.username = $event)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              vue.createVNode(_component_el_form_item, {
                label: "密码：",
                prop: "password",
                required: ""
              }, {
                default: vue.withCtx(() => [
                  vue.createVNode(_component_el_input, {
                    modelValue: loginForm.value.password,
                    "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => loginForm.value.password = $event),
                    type: "password",
                    "show-password": ""
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              vue.createVNode(_component_el_form_item, {
                label: "确认密码：",
                prop: "rePassword",
                required: ""
              }, {
                default: vue.withCtx(() => [
                  vue.createVNode(_component_el_input, {
                    modelValue: loginForm.value.rePassword,
                    "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => loginForm.value.rePassword = $event),
                    type: "password",
                    "show-password": ""
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              vue.createVNode(_component_el_form_item, null, {
                default: vue.withCtx(() => [
                  vue.createVNode(_component_el_button, {
                    type: "primary",
                    onClick: registerOnSubmit
                  }, {
                    default: vue.withCtx(() => _cache[14] || (_cache[14] = [
                      vue.createTextVNode("注册")
                    ])),
                    _: 1
                  }),
                  vue.createElementVNode("div", _hoisted_2$1, [
                    vue.createVNode(_component_el_space, null, {
                      default: vue.withCtx(() => [
                        vue.createVNode(_component_el_button, {
                          type: "primary",
                          text: "",
                          onClick: _cache[7] || (_cache[7] = ($event) => formMode.value = 1)
                        }, {
                          default: vue.withCtx(() => _cache[15] || (_cache[15] = [
                            vue.createTextVNode("登录")
                          ])),
                          _: 1
                        }),
                        vue.createVNode(_component_el_button, {
                          type: "primary",
                          text: "",
                          onClick: close
                        }, {
                          default: vue.withCtx(() => _cache[16] || (_cache[16] = [
                            vue.createTextVNode("关闭")
                          ])),
                          _: 1
                        })
                      ]),
                      _: 1
                    })
                  ])
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["model", "rules"])) : vue.createCommentVNode("", true),
          loginType.value === "webdav" ? (vue.openBlock(), vue.createBlock(_component_el_form, {
            key: 2,
            ref_key: "webdavFormRef",
            ref: webdavFormRef,
            model: webdavForm.value,
            rules: webdavRules.value,
            "label-width": "120px"
          }, {
            default: vue.withCtx(() => [
              vue.createVNode(_component_el_form_item, {
                label: "服务器：",
                prop: "url",
                required: ""
              }, {
                default: vue.withCtx(() => [
                  vue.createVNode(_component_el_input, {
                    modelValue: webdavForm.value.url,
                    "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => webdavForm.value.url = $event),
                    placeholder: "例如: https://dav.jianguoyun.com/dav/"
                  }, null, 8, ["modelValue"]),
                  vue.createElementVNode("div", _hoisted_3$1, [
                    vue.createVNode(_component_el_text, {
                      type: "primary",
                      class: "text-info"
                    }, {
                      default: vue.withCtx(() => _cache[17] || (_cache[17] = [
                        vue.createTextVNode("* 坚果云 WebDAV 地址格式：https://dav.jianguoyun.com/dav/")
                      ])),
                      _: 1
                    })
                  ])
                ]),
                _: 1
              }),
              vue.createVNode(_component_el_form_item, {
                label: "用户名：",
                prop: "username",
                required: ""
              }, {
                default: vue.withCtx(() => [
                  vue.createVNode(_component_el_input, {
                    modelValue: webdavForm.value.username,
                    "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => webdavForm.value.username = $event),
                    placeholder: "请输入邮箱地址"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              vue.createVNode(_component_el_form_item, {
                label: "密码：",
                prop: "password",
                required: ""
              }, {
                default: vue.withCtx(() => [
                  vue.createVNode(_component_el_input, {
                    modelValue: webdavForm.value.password,
                    "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => webdavForm.value.password = $event),
                    type: "password",
                    placeholder: "请输入应用密码",
                    "show-password": ""
                  }, null, 8, ["modelValue"]),
                  vue.createElementVNode("div", _hoisted_4$1, [
                    vue.createVNode(_component_el_text, {
                      type: "primary",
                      class: "text-info"
                    }, {
                      default: vue.withCtx(() => _cache[18] || (_cache[18] = [
                        vue.createTextVNode("* 坚果云需要使用应用密码而非登录密码")
                      ])),
                      _: 1
                    })
                  ])
                ]),
                _: 1
              }),
              vue.createVNode(_component_el_form_item, null, {
                default: vue.withCtx(() => [
                  vue.createVNode(_component_el_button, {
                    type: "primary",
                    onClick: webdavLoginOnSubmit,
                    loading: webdavLoading.value
                  }, {
                    default: vue.withCtx(() => _cache[19] || (_cache[19] = [
                      vue.createTextVNode("登录")
                    ])),
                    _: 1
                  }, 8, ["loading"]),
                  vue.createElementVNode("div", _hoisted_5$1, [
                    vue.createVNode(_component_el_space, null, {
                      default: vue.withCtx(() => [
                        vue.createVNode(_component_el_button, {
                          type: "primary",
                          text: "",
                          onClick: close
                        }, {
                          default: vue.withCtx(() => _cache[20] || (_cache[20] = [
                            vue.createTextVNode("关闭")
                          ])),
                          _: 1
                        })
                      ]),
                      _: 1
                    })
                  ])
                ]),
                _: 1
              }),
              vue.createVNode(_component_el_space, {
                direction: "vertical",
                alignment: "flex-start",
                style: { "margin-top": "18px" }
              }, {
                default: vue.withCtx(() => [
                  vue.createElementVNode("div", null, [
                    vue.createVNode(_component_el_text, {
                      type: "primary",
                      class: "text-info"
                    }, {
                      default: vue.withCtx(() => _cache[21] || (_cache[21] = [
                        vue.createTextVNode("* WebDAV 配置仅存储在本地，不会上传至云端")
                      ])),
                      _: 1
                    })
                  ]),
                  vue.createElementVNode("div", null, [
                    vue.createVNode(_component_el_text, {
                      type: "primary",
                      class: "text-info"
                    }, {
                      default: vue.withCtx(() => _cache[22] || (_cache[22] = [
                        vue.createTextVNode("* 启用 WebDAV 后，所有的同步操作将通过 WebDAV 进行")
                      ])),
                      _: 1
                    })
                  ])
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["model", "rules"])) : vue.createCommentVNode("", true)
        ]);
      };
    }
  };
  const _hoisted_1 = { class: "setBox" };
  const _hoisted_2 = { class: "card-header" };
  const _hoisted_3 = { class: "header-left" };
  const _hoisted_4 = {
    key: 2,
    class: "login-type"
  };
  const _hoisted_5 = {
    key: 3,
    class: "login-type"
  };
  const _hoisted_6 = { class: "header-right" };
  const _hoisted_7 = { class: "button-group" };
  const _hoisted_8 = {
    key: 0,
    class: "login-container"
  };
  const _hoisted_9 = { class: "login-header" };
  const _hoisted_10 = {
    key: 1,
    class: "settings-container"
  };
  const _hoisted_11 = { class: "settings-header" };
  const _hoisted_12 = { key: 0 };
  const _hoisted_13 = { key: 0 };
  const _hoisted_14 = { key: 1 };
  const _hoisted_15 = {
    key: 2,
    class: "settings-container"
  };
  const _hoisted_16 = { class: "settings-header" };
  const _hoisted_17 = {
    key: 3,
    class: "settings-container"
  };
  const _hoisted_18 = { class: "settings-header" };
  const _hoisted_19 = {
    key: 4,
    class: "main-content"
  };
  const _hoisted_20 = {
    key: 0,
    class: "list"
  };
  const _hoisted_21 = { class: "list-left" };
  const _hoisted_22 = { class: "list-number" };
  const _hoisted_23 = { class: "list-title" };
  const _hoisted_24 = { class: "list-right" };
  const _hoisted_25 = {
    key: 1,
    class: "tips"
  };
  const _hoisted_26 = { key: 0 };
  const _hoisted_27 = { class: "addReplyBox" };
  const _sfc_main = {
    __name: "Set",
    emits: ["updateMyList", "updateConstVar", "updateAIModel", "updateQuickAddSettings"],
    setup(__props, { emit: __emit }) {
      const { proxy } = vue.getCurrentInstance();
      const myList = vue.ref([]);
      const systemList = vue.ref([]);
      const systemListCount = vue.ref(0);
      const loading = vue.ref(false);
      const isLogin = vue.ref(false);
      const realtimeSync = vue.ref(false);
      const realtimeBackup = vue.ref(false);
      const submitNow = vue.ref(false);
      const enableQuickAddToMyList = vue.ref(true);
      const enableQuickAddAndShare = vue.ref(true);
      const showLogin = vue.ref(false);
      const showOptionsSettings = vue.ref(false);
      const showConstSettings = vue.ref(false);
      const showAISettings = vue.ref(false);
      const newReply = vue.ref("");
      const windowSize = vue.ref({
        width: window.innerWidth,
        height: window.innerHeight
      });
      const queryData = vue.ref({
        page: 1,
        prop: "replyId",
        order: "desc"
      });
      const constVar = vue.ref({
        email: "",
        qq: "",
        wechat: "",
        url: "",
        base64: false
      });
      const emit = __emit;
      function getQuickAddSetting(key) {
        const fullKey = `${proxy.$storage.userStorageKey}.${key}`;
        const userData = proxy.$storage.getAll();
        if (!Object.prototype.hasOwnProperty.call(userData, fullKey)) {
          return true;
        }
        return userData[fullKey] === true || userData[fullKey] === "true" || userData[fullKey] === 1;
      }
      function normalizeQuickAddSetting(value) {
        return value === true || value === "true" || value === 1;
      }
      vue.onBeforeMount(() => {
        const userId = proxy.$storage.getUserInfo("userId");
        isLogin.value = !!userId;
        realtimeSync.value = proxy.$storage.getUserInfo("realtimeSync") || false;
        realtimeBackup.value = proxy.$storage.getUserInfo("realtimeBackup") || false;
        submitNow.value = proxy.$storage.getUserInfo("submitNow") || false;
        enableQuickAddToMyList.value = getQuickAddSetting("enableQuickAddToMyList");
        enableQuickAddAndShare.value = getQuickAddSetting("enableQuickAddAndShare");
        constVar.value = proxy.$storage.getUserInfo("constVar") || constVar.value;
        getMyList();
        getSystemList();
        proxy.$on("dataRestored", handleDataRestored);
      });
      function handleDataRestored(data) {
        console.log("设置组件接收到数据恢复事件", data);
        if (data) {
          if (data.QuickReply) {
            myList.value = data.QuickReply;
            updateMyList();
            console.log("设置面板已更新回复列表", myList.value.length, "条");
          }
          const userSettingsPrefix = proxy.$storage.userStorageKey + ".";
          Object.keys(data).forEach((key) => {
            if (key.startsWith(userSettingsPrefix)) {
              const settingKey = key.replace(userSettingsPrefix, "");
              if (settingKey === "realtimeSync") {
                realtimeSync.value = data[key] || false;
                console.log("已更新实时同步设置:", realtimeSync.value);
              } else if (settingKey === "realtimeBackup") {
                realtimeBackup.value = data[key] || false;
                console.log("已更新实时备份设置:", realtimeBackup.value);
              } else if (settingKey === "submitNow") {
                submitNow.value = data[key] || false;
                console.log("已更新立即提交设置:", submitNow.value);
              } else if (settingKey === "enableQuickAddToMyList") {
                enableQuickAddToMyList.value = normalizeQuickAddSetting(data[key]);
                emit("updateQuickAddSettings");
                console.log("已更新添加到我的回复列表快捷按钮设置:", enableQuickAddToMyList.value);
              } else if (settingKey === "enableQuickAddAndShare") {
                enableQuickAddAndShare.value = normalizeQuickAddSetting(data[key]);
                emit("updateQuickAddSettings");
                console.log("已更新添加到我的并分享快捷按钮设置:", enableQuickAddAndShare.value);
              } else if (settingKey === "constVar") {
                constVar.value = data[key] || constVar.value;
                emit("updateConstVar");
                console.log("已更新常量设置");
              }
            }
          });
          getSystemList();
        }
      }
      function getMyList() {
        let myListStorage = proxy.$storage.get();
        myList.value = myListStorage && myListStorage.length > 0 ? myListStorage : [];
      }
      async function getSystemList() {
        loading.value = true;
        let res = await proxy.$api.selectList(queryData.value.page, queryData.value.prop, queryData.value.order);
        systemList.value = res.data.totalCount > 0 ? res.data.list : [];
        systemListCount.value = res.data.totalCount;
        loading.value = false;
      }
      function currentPageChange(current) {
        queryData.value.page = current;
        getSystemList();
      }
      function sortChange(e) {
        queryData.value.prop = e.order ? e.prop : "replyId";
        queryData.value.order = e.order === "descending" || !e.order ? "desc" : "asc";
        getSystemList();
      }
      function addReply() {
        if (newReply.value == "") {
          proxy.$message.error("回复内容不能为空！");
          return false;
        }
        if (myList.value.indexOf(newReply.value) != -1) {
          proxy.$message.error("该回复已添加过！");
          newReply.value = "";
          return false;
        }
        if (myList.value.length >= 10) {
          proxy.$message.warning("自定义回复，超出条数上限！");
          return false;
        }
        myList.value.push(newReply.value);
        realtimeSync.value && upload();
        realtimeBackup.value && uploadAll();
        updateMyList();
        newReply.value = "";
        return true;
      }
      function updateMyList() {
        proxy.$storage.set(myList.value);
        emit("updateMyList", myList.value);
      }
      function delReply(index) {
        myList.value.splice(index, 1);
        updateMyList();
        realtimeSync.value && upload();
        realtimeBackup.value && uploadAll();
      }
      function shareReply(index) {
        proxy.$api.replyInsert(myList.value[index]).then((res) => {
          proxy.$message.success(res.message);
          getSystemList();
        }).catch((err) => {
          proxy.$message.error(err.message);
        });
      }
      function likeReply(index) {
        proxy.$api.likeCountUpdate(systemList.value[index].replyId).then((res) => {
          if (res.code == 0) {
            systemList.value[index]["likeCount"] = res.data.likeCount;
            proxy.$message.success("点赞成功");
          } else {
            proxy.$message.error(res.message);
          }
        }).catch((err) => {
          proxy.$message.error(err.message);
        });
      }
      function collectReply(index) {
        let nStr = systemList.value[index].content;
        if (myList.value.indexOf(nStr) != -1) {
          proxy.$message.error("该回复已添加过！");
          return false;
        }
        newReply.value = nStr;
        proxy.$api.collectCountUpdate(systemList.value[index].replyId).then((res) => {
          if (res.code == 0) {
            addReply() && proxy.$message.success("收藏成功");
            realtimeSync.value && upload();
            realtimeBackup.value && uploadAll();
          } else {
            proxy.$message.error(res.message);
          }
        }).catch((err) => {
          proxy.$message.error(err.message);
        });
      }
      function onLoginSuccess() {
        showLogin.value = false;
        isLogin.value = true;
        const userId = proxy.$storage.getUserInfo("userId");
        if (userId === "webdav_user") {
          console.log("WebDAV用户登录成功，自动执行全量恢复");
          downloadAll();
        } else {
          myList.value.length === 0 && download();
        }
      }
      function closeLogin() {
        showLogin.value = false;
      }
      function closeOptionsSettings() {
        showOptionsSettings.value = false;
      }
      function closeConstSettings() {
        showConstSettings.value = false;
      }
      function closeAISettings() {
        showAISettings.value = false;
      }
      function upload() {
        proxy.$storage.uploadList();
      }
      async function download() {
        let list = await proxy.$storage.downloadList();
        myList.value = list;
        updateMyList();
      }
      function uploadAll() {
        proxy.$storage.uploadAll();
      }
      async function downloadAll() {
        loading.value = true;
        try {
          let all = await proxy.$storage.downloadAll();
          if (all) {
            if (!all.QuickReply || all.QuickReply.length === 0) {
              proxy.$message.warning("恢复的数据中没有快捷回复");
            } else {
              console.log("全量恢复完成，恢复了", all.QuickReply.length, "条回复");
            }
          }
        } catch (error) {
          console.error("全量恢复出错:", error);
          proxy.$message.error("全量恢复出错: " + error.message);
        } finally {
          loading.value = false;
        }
      }
      function logout() {
        proxy.$storage.setUserInfo("userId", "");
        isLogin.value = false;
        showOptionsSettings.value = false;
        showConstSettings.value = false;
        showAISettings.value = false;
        proxy.$message.success("已注销登录");
      }
      function onRealtimeSyncChange(e) {
        realtimeSync.value = e;
        proxy.$storage.setUserInfo("realtimeSync", e);
        realtimeBackup.value && uploadAll();
      }
      function onRealtimeBackupChange(e) {
        realtimeBackup.value = e;
        proxy.$storage.setUserInfo("realtimeBackup", e);
        realtimeBackup.value && uploadAll();
      }
      function onSubmitNowChange(e) {
        submitNow.value = e;
        proxy.$storage.setUserInfo("submitNow", e);
        realtimeBackup.value && uploadAll();
      }
      function onEnableQuickAddToMyListChange(e) {
        enableQuickAddToMyList.value = e;
        proxy.$storage.setUserInfo("enableQuickAddToMyList", e);
        emit("updateQuickAddSettings");
        realtimeBackup.value && uploadAll();
      }
      function onEnableQuickAddAndShareChange(e) {
        enableQuickAddAndShare.value = e;
        proxy.$storage.setUserInfo("enableQuickAddAndShare", e);
        emit("updateQuickAddSettings");
        realtimeBackup.value && uploadAll();
      }
      function updateAI() {
        emit("updateAIModel");
        realtimeBackup.value && uploadAll();
      }
      function constVarChange() {
        proxy.$storage.setUserInfo("constVar", constVar.value);
        emit("updateConstVar");
        realtimeBackup.value && uploadAll();
      }
      function isWebDAVUser() {
        const userId = proxy.$storage.getUserInfo("userId");
        return userId === "webdav_user";
      }
      function openOptionsSettings() {
        showOptionsSettings.value = true;
        showConstSettings.value = false;
        showAISettings.value = false;
      }
      function openConstSettings() {
        showOptionsSettings.value = false;
        showConstSettings.value = true;
        showAISettings.value = false;
      }
      function openAISettings() {
        showOptionsSettings.value = false;
        showConstSettings.value = false;
        showAISettings.value = true;
      }
      function backupToClipboard() {
        loading.value = true;
        try {
          const allData = proxy.$storage.getAllUserData();
          const dataString = JSON.stringify({
            _meta: {
              app: "bbs_quickreply",
              version: proxy.$app.version,
              timestamp: (/* @__PURE__ */ new Date()).toISOString(),
              note: "Beta功能: 此备份仅用于在不同登录方式间迁移数据，非长期存储方案"
            },
            data: allData
          });
          navigator.clipboard.writeText(dataString).then(() => {
            proxy.$message.success("数据已成功备份到剪贴板");
          }).catch((err) => {
            console.error("剪贴板操作失败:", err);
            proxy.$message.error("剪贴板操作失败: " + err.message);
          });
        } catch (error) {
          console.error("备份到剪贴板出错:", error);
          proxy.$message.error("备份到剪贴板出错: " + error.message);
        } finally {
          loading.value = false;
        }
      }
      function restoreFromClipboard() {
        loading.value = true;
        try {
          navigator.clipboard.readText().then((text) => {
            try {
              const clipData = JSON.parse(text);
              if (!clipData._meta || clipData._meta.app !== "bbs_quickreply") {
                proxy.$message.error("无效的备份数据格式");
                loading.value = false;
                return;
              }
              proxy.$confirm(
                "从剪贴板恢复将覆盖当前数据。这是一个Beta功能，主要用于数据迁移。确定要继续吗？",
                "恢复确认",
                {
                  confirmButtonText: "确定",
                  cancelButtonText: "取消",
                  type: "warning"
                }
              ).then(() => {
                const restoreData = clipData.data;
                proxy.$storage.restoreAllUserData(restoreData);
                if (restoreData.QuickReply) {
                  myList.value = restoreData.QuickReply;
                  updateMyList();
                }
                const userId = proxy.$storage.getUserInfo("userId");
                isLogin.value = !!userId;
                realtimeSync.value = proxy.$storage.getUserInfo("realtimeSync") || false;
                realtimeBackup.value = proxy.$storage.getUserInfo("realtimeBackup") || false;
                submitNow.value = proxy.$storage.getUserInfo("submitNow") || false;
                enableQuickAddToMyList.value = getQuickAddSetting("enableQuickAddToMyList");
                enableQuickAddAndShare.value = getQuickAddSetting("enableQuickAddAndShare");
                constVar.value = proxy.$storage.getUserInfo("constVar") || constVar.value;
                emit("updateConstVar");
                emit("updateAIModel");
                emit("updateQuickAddSettings");
                proxy.$message.success("数据恢复成功");
              }).catch(() => {
                proxy.$message.info("已取消恢复操作");
              }).finally(() => {
                loading.value = false;
              });
            } catch (error) {
              console.error("解析剪贴板数据出错:", error);
              proxy.$message.error("无法解析剪贴板数据: " + error.message);
              loading.value = false;
            }
          }).catch((err) => {
            console.error("读取剪贴板失败:", err);
            proxy.$message.error("读取剪贴板失败: " + err.message);
            loading.value = false;
          });
        } catch (error) {
          console.error("从剪贴板恢复出错:", error);
          proxy.$message.error("从剪贴板恢复出错: " + error.message);
          loading.value = false;
        }
      }
      return (_ctx, _cache) => {
        const _component_el_button = vue.resolveComponent("el-button");
        const _component_el_col = vue.resolveComponent("el-col");
        const _component_ArrowDown = vue.resolveComponent("ArrowDown");
        const _component_el_icon = vue.resolveComponent("el-icon");
        const _component_el_dropdown_item = vue.resolveComponent("el-dropdown-item");
        const _component_el_divider = vue.resolveComponent("el-divider");
        const _component_el_dropdown_menu = vue.resolveComponent("el-dropdown-menu");
        const _component_el_dropdown = vue.resolveComponent("el-dropdown");
        const _component_el_row = vue.resolveComponent("el-row");
        const _component_app_login = vue.resolveComponent("app-login");
        const _component_el_checkbox = vue.resolveComponent("el-checkbox");
        const _component_el_text = vue.resolveComponent("el-text");
        const _component_el_space = vue.resolveComponent("el-space");
        const _component_el_input = vue.resolveComponent("el-input");
        const _component_el_form_item = vue.resolveComponent("el-form-item");
        const _component_el_switch = vue.resolveComponent("el-switch");
        const _component_el_form = vue.resolveComponent("el-form");
        const _component_app_set_ai = vue.resolveComponent("app-set-ai");
        const _component_el_tooltip = vue.resolveComponent("el-tooltip");
        const _component_el_card = vue.resolveComponent("el-card");
        const _component_el_table_column = vue.resolveComponent("el-table-column");
        const _component_el_tag = vue.resolveComponent("el-tag");
        const _component_el_table = vue.resolveComponent("el-table");
        const _component_el_pagination = vue.resolveComponent("el-pagination");
        const _directive_loading = vue.resolveDirective("loading");
        return vue.openBlock(), vue.createElementBlock("div", _hoisted_1, [
          vue.createVNode(_component_el_card, {
            class: "box-card",
            shadow: "never"
          }, {
            header: vue.withCtx(() => [
              vue.createElementVNode("div", _hoisted_2, [
                vue.createVNode(_component_el_row, { gutter: 10 }, {
                  default: vue.withCtx(() => [
                    vue.createVNode(_component_el_col, {
                      xs: 24,
                      sm: 6,
                      md: 6,
                      lg: 6,
                      xl: 6
                    }, {
                      default: vue.withCtx(() => [
                        vue.createElementVNode("div", _hoisted_3, [
                          !isLogin.value ? (vue.openBlock(), vue.createBlock(_component_el_button, {
                            key: 0,
                            type: "primary",
                            size: "small",
                            onClick: _cache[0] || (_cache[0] = ($event) => showLogin.value = true)
                          }, {
                            default: vue.withCtx(() => _cache[12] || (_cache[12] = [
                              vue.createTextVNode("登录")
                            ])),
                            _: 1
                          })) : (vue.openBlock(), vue.createBlock(_component_el_button, {
                            key: 1,
                            type: "danger",
                            size: "small",
                            onClick: logout
                          }, {
                            default: vue.withCtx(() => _cache[13] || (_cache[13] = [
                              vue.createTextVNode("注销")
                            ])),
                            _: 1
                          })),
                          isLogin.value && isWebDAVUser() ? (vue.openBlock(), vue.createElementBlock("span", _hoisted_4, "WebDAV 同步")) : vue.createCommentVNode("", true),
                          isLogin.value && !isWebDAVUser() ? (vue.openBlock(), vue.createElementBlock("span", _hoisted_5, "账号同步")) : vue.createCommentVNode("", true)
                        ])
                      ]),
                      _: 1
                    }),
                    vue.createVNode(_component_el_col, {
                      xs: 24,
                      sm: 18,
                      md: 18,
                      lg: 18,
                      xl: 18
                    }, {
                      default: vue.withCtx(() => [
                        vue.createElementVNode("div", _hoisted_6, [
                          vue.createVNode(_component_el_row, { gutter: 8 }, {
                            default: vue.withCtx(() => [
                              vue.createVNode(_component_el_col, {
                                xs: 24,
                                sm: 24,
                                md: 24,
                                lg: 24,
                                xl: 24
                              }, {
                                default: vue.withCtx(() => [
                                  vue.createElementVNode("div", _hoisted_7, [
                                    isLogin.value ? (vue.openBlock(), vue.createBlock(_component_el_dropdown, {
                                      key: 0,
                                      trigger: "click",
                                      class: "header-button"
                                    }, {
                                      dropdown: vue.withCtx(() => [
                                        vue.createVNode(_component_el_dropdown_menu, null, {
                                          default: vue.withCtx(() => [
                                            vue.createVNode(_component_el_dropdown_item, {
                                              icon: "Upload",
                                              onClick: uploadAll
                                            }, {
                                              default: vue.withCtx(() => _cache[15] || (_cache[15] = [
                                                vue.createTextVNode(" 全量备份 ")
                                              ])),
                                              _: 1
                                            }),
                                            vue.createVNode(_component_el_dropdown_item, {
                                              icon: "Download",
                                              onClick: downloadAll
                                            }, {
                                              default: vue.withCtx(() => _cache[16] || (_cache[16] = [
                                                vue.createTextVNode(" 全量恢复 ")
                                              ])),
                                              _: 1
                                            }),
                                            vue.createVNode(_component_el_divider, { style: { "margin": "5px 0" } }),
                                            vue.createVNode(_component_el_dropdown_item, {
                                              icon: "CopyDocument",
                                              onClick: backupToClipboard
                                            }, {
                                              default: vue.withCtx(() => _cache[17] || (_cache[17] = [
                                                vue.createTextVNode(" 备份到剪贴板 ")
                                              ])),
                                              _: 1
                                            }),
                                            vue.createVNode(_component_el_dropdown_item, {
                                              icon: "DocumentCopy",
                                              onClick: restoreFromClipboard
                                            }, {
                                              default: vue.withCtx(() => _cache[18] || (_cache[18] = [
                                                vue.createTextVNode(" 从剪贴板恢复 ")
                                              ])),
                                              _: 1
                                            })
                                          ]),
                                          _: 1
                                        })
                                      ]),
                                      default: vue.withCtx(() => [
                                        vue.createVNode(_component_el_button, {
                                          type: "primary",
                                          size: "small"
                                        }, {
                                          default: vue.withCtx(() => [
                                            _cache[14] || (_cache[14] = vue.createTextVNode(" 全量同步 ")),
                                            vue.createVNode(_component_el_icon, { class: "el-icon--right" }, {
                                              default: vue.withCtx(() => [
                                                vue.createVNode(_component_ArrowDown)
                                              ]),
                                              _: 1
                                            })
                                          ]),
                                          _: 1
                                        })
                                      ]),
                                      _: 1
                                    })) : vue.createCommentVNode("", true),
                                    isLogin.value ? (vue.openBlock(), vue.createBlock(_component_el_button, {
                                      key: 1,
                                      type: "success",
                                      icon: "Setting",
                                      size: "small",
                                      class: "header-button",
                                      onClick: openOptionsSettings
                                    }, {
                                      default: vue.withCtx(() => _cache[19] || (_cache[19] = [
                                        vue.createTextVNode("选项")
                                      ])),
                                      _: 1
                                    })) : vue.createCommentVNode("", true),
                                    isLogin.value ? (vue.openBlock(), vue.createBlock(_component_el_button, {
                                      key: 2,
                                      type: "info",
                                      icon: "Edit",
                                      size: "small",
                                      class: "header-button",
                                      onClick: openConstSettings
                                    }, {
                                      default: vue.withCtx(() => _cache[20] || (_cache[20] = [
                                        vue.createTextVNode("常量")
                                      ])),
                                      _: 1
                                    })) : vue.createCommentVNode("", true),
                                    isLogin.value ? (vue.openBlock(), vue.createBlock(_component_el_button, {
                                      key: 3,
                                      type: "primary",
                                      icon: "MagicStick",
                                      size: "small",
                                      class: "header-button",
                                      onClick: openAISettings
                                    }, {
                                      default: vue.withCtx(() => _cache[21] || (_cache[21] = [
                                        vue.createTextVNode("AI")
                                      ])),
                                      _: 1
                                    })) : vue.createCommentVNode("", true)
                                  ])
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          })
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ])
            ]),
            default: vue.withCtx(() => [
              showLogin.value ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_8, [
                vue.createElementVNode("div", _hoisted_9, [
                  _cache[23] || (_cache[23] = vue.createElementVNode("h3", null, "账号登录", -1)),
                  vue.createVNode(_component_el_button, {
                    type: "primary",
                    text: "",
                    icon: "Back",
                    onClick: closeLogin
                  }, {
                    default: vue.withCtx(() => _cache[22] || (_cache[22] = [
                      vue.createTextVNode("返回")
                    ])),
                    _: 1
                  })
                ]),
                vue.createVNode(_component_app_login, {
                  onOnSuccess: onLoginSuccess,
                  onOnClose: closeLogin
                })
              ])) : vue.createCommentVNode("", true),
              showOptionsSettings.value ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_10, [
                vue.createElementVNode("div", _hoisted_11, [
                  _cache[25] || (_cache[25] = vue.createElementVNode("h3", null, "选项设置", -1)),
                  vue.createVNode(_component_el_button, {
                    type: "primary",
                    text: "",
                    icon: "Back",
                    onClick: closeOptionsSettings
                  }, {
                    default: vue.withCtx(() => _cache[24] || (_cache[24] = [
                      vue.createTextVNode("返回")
                    ])),
                    _: 1
                  })
                ]),
                vue.createVNode(_component_el_space, {
                  direction: "vertical",
                  alignment: "flex-start"
                }, {
                  default: vue.withCtx(() => [
                    !isWebDAVUser() ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_12, [
                      vue.createVNode(_component_el_checkbox, {
                        modelValue: realtimeSync.value,
                        "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => realtimeSync.value = $event),
                        label: "实时同步，本地回复列表修改后立即上传",
                        size: "small",
                        checked: realtimeSync.value,
                        onChange: onRealtimeSyncChange
                      }, null, 8, ["modelValue", "checked"])
                    ])) : vue.createCommentVNode("", true),
                    vue.createElementVNode("div", null, [
                      vue.createVNode(_component_el_checkbox, {
                        modelValue: realtimeBackup.value,
                        "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => realtimeBackup.value = $event),
                        label: "实时备份，本地回复列表及任一配置修改后立即备份至云端",
                        size: "small",
                        checked: realtimeBackup.value,
                        onChange: onRealtimeBackupChange
                      }, null, 8, ["modelValue", "checked"])
                    ]),
                    vue.createElementVNode("div", null, [
                      vue.createVNode(_component_el_checkbox, {
                        modelValue: submitNow.value,
                        "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => submitNow.value = $event),
                        label: "立即提交，选择快捷回帖内容后立即提交回帖",
                        size: "small",
                        checked: submitNow.value,
                        onChange: onSubmitNowChange
                      }, null, 8, ["modelValue", "checked"])
                    ]),
                    vue.createElementVNode("div", null, [
                      vue.createVNode(_component_el_checkbox, {
                        modelValue: enableQuickAddToMyList.value,
                        "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => enableQuickAddToMyList.value = $event),
                        label: "启用添加到我的回复列表的快捷按钮",
                        size: "small",
                        checked: enableQuickAddToMyList.value,
                        onChange: onEnableQuickAddToMyListChange
                      }, null, 8, ["modelValue", "checked"])
                    ]),
                    vue.createElementVNode("div", null, [
                      vue.createVNode(_component_el_checkbox, {
                        modelValue: enableQuickAddAndShare.value,
                        "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => enableQuickAddAndShare.value = $event),
                        label: "启用添加到我的并分享的快捷按钮",
                        size: "small",
                        checked: enableQuickAddAndShare.value,
                        onChange: onEnableQuickAddAndShareChange
                      }, null, 8, ["modelValue", "checked"])
                    ]),
                    vue.createVNode(_component_el_space, {
                      direction: "vertical",
                      alignment: "flex-start",
                      style: { "margin-top": "18px" }
                    }, {
                      default: vue.withCtx(() => [
                        !isWebDAVUser() ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_13, [
                          vue.createVNode(_component_el_text, {
                            type: "primary",
                            class: "text-info"
                          }, {
                            default: vue.withCtx(() => _cache[26] || (_cache[26] = [
                              vue.createTextVNode("* AI和常量只存在本地，不参与同步")
                            ])),
                            _: 1
                          })
                        ])) : vue.createCommentVNode("", true),
                        !isWebDAVUser() ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_14, [
                          vue.createVNode(_component_el_text, {
                            type: "primary",
                            class: "text-info"
                          }, {
                            default: vue.withCtx(() => _cache[27] || (_cache[27] = [
                              vue.createTextVNode("* 如需备份所有配置请使用操全量同步操作中的全量备份、全量恢复功能")
                            ])),
                            _: 1
                          })
                        ])) : vue.createCommentVNode("", true),
                        vue.createElementVNode("div", null, [
                          vue.createVNode(_component_el_text, {
                            type: "primary",
                            class: "text-info"
                          }, {
                            default: vue.withCtx(() => _cache[28] || (_cache[28] = [
                              vue.createTextVNode("* 全量备份仅为方便多设备同步配置，使用base64存储，请知悉")
                            ])),
                            _: 1
                          })
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ])) : vue.createCommentVNode("", true),
              showConstSettings.value ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_15, [
                vue.createElementVNode("div", _hoisted_16, [
                  _cache[30] || (_cache[30] = vue.createElementVNode("h3", null, "常量设置", -1)),
                  vue.createVNode(_component_el_button, {
                    type: "primary",
                    text: "",
                    icon: "Back",
                    onClick: closeConstSettings
                  }, {
                    default: vue.withCtx(() => _cache[29] || (_cache[29] = [
                      vue.createTextVNode("返回")
                    ])),
                    _: 1
                  })
                ]),
                vue.createVNode(_component_el_form, {
                  model: constVar.value,
                  "label-width": "60",
                  style: { "max-width": "600px" }
                }, {
                  default: vue.withCtx(() => [
                    vue.createVNode(_component_el_form_item, { label: "邮箱" }, {
                      default: vue.withCtx(() => [
                        vue.createVNode(_component_el_input, {
                          modelValue: constVar.value.email,
                          "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => constVar.value.email = $event),
                          onChange: constVarChange
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    vue.createVNode(_component_el_form_item, { label: "QQ" }, {
                      default: vue.withCtx(() => [
                        vue.createVNode(_component_el_input, {
                          modelValue: constVar.value.qq,
                          "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => constVar.value.qq = $event),
                          onChange: constVarChange
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    vue.createVNode(_component_el_form_item, { label: "微信" }, {
                      default: vue.withCtx(() => [
                        vue.createVNode(_component_el_input, {
                          modelValue: constVar.value.wechat,
                          "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => constVar.value.wechat = $event),
                          onChange: constVarChange
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    vue.createVNode(_component_el_form_item, { label: "网址" }, {
                      default: vue.withCtx(() => [
                        vue.createVNode(_component_el_input, {
                          modelValue: constVar.value.url,
                          "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => constVar.value.url = $event),
                          onChange: constVarChange
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    vue.createVNode(_component_el_form_item, { label: "加密" }, {
                      default: vue.withCtx(() => [
                        vue.createVNode(_component_el_switch, {
                          modelValue: constVar.value.base64,
                          "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => constVar.value.base64 = $event),
                          onChange: constVarChange
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["model"]),
                vue.createVNode(_component_el_space, {
                  direction: "vertical",
                  alignment: "flex-start"
                }, {
                  default: vue.withCtx(() => [
                    vue.createElementVNode("div", null, [
                      vue.createVNode(_component_el_text, {
                        type: "primary",
                        class: "text-info"
                      }, {
                        default: vue.withCtx(() => _cache[31] || (_cache[31] = [
                          vue.createTextVNode("* 可在快捷回帖中使用以上常量：{email}、{qq}、{wechat}、{url}，例：我的邮箱是{email}，我的QQ是{qq}；")
                        ])),
                        _: 1
                      })
                    ]),
                    vue.createElementVNode("div", null, [
                      vue.createVNode(_component_el_text, {
                        type: "primary",
                        class: "text-info"
                      }, {
                        default: vue.withCtx(() => _cache[32] || (_cache[32] = [
                          vue.createTextVNode("* 开启加密后，只在回帖时显示base64加密后的常量；")
                        ])),
                        _: 1
                      })
                    ])
                  ]),
                  _: 1
                })
              ])) : vue.createCommentVNode("", true),
              showAISettings.value ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_17, [
                vue.createElementVNode("div", _hoisted_18, [
                  _cache[34] || (_cache[34] = vue.createElementVNode("h3", null, "AI设置", -1)),
                  vue.createVNode(_component_el_button, {
                    type: "primary",
                    text: "",
                    icon: "Back",
                    onClick: closeAISettings
                  }, {
                    default: vue.withCtx(() => _cache[33] || (_cache[33] = [
                      vue.createTextVNode("返回")
                    ])),
                    _: 1
                  })
                ]),
                vue.createVNode(_component_app_set_ai, {
                  ref: "setAIPanel",
                  onUpdateAI: updateAI
                }, null, 512)
              ])) : vue.createCommentVNode("", true),
              !showLogin.value && !showOptionsSettings.value && !showConstSettings.value && !showAISettings.value ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_19, [
                vue.createVNode(_component_el_row, { gutter: 30 }, {
                  default: vue.withCtx(() => [
                    vue.createVNode(_component_el_col, {
                      span: 9,
                      md: { span: 9 },
                      sm: { span: 24 },
                      xs: { span: 24 }
                    }, {
                      default: vue.withCtx(() => [
                        vue.createVNode(_component_el_card, {
                          class: "my-replies-card",
                          shadow: "never"
                        }, {
                          header: vue.withCtx(() => _cache[35] || (_cache[35] = [
                            vue.createElementVNode("div", { class: "card-title" }, "我在用的", -1)
                          ])),
                          default: vue.withCtx(() => [
                            vue.createElementVNode("div", null, [
                              myList.value.length > 0 ? (vue.openBlock(), vue.createElementBlock("ul", _hoisted_20, [
                                (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(myList.value, (item, index) => {
                                  return vue.openBlock(), vue.createElementBlock("li", { key: index }, [
                                    vue.createElementVNode("div", _hoisted_21, [
                                      vue.createElementVNode("div", _hoisted_22, vue.toDisplayString(`${index + 1}、`), 1),
                                      vue.createElementVNode("div", _hoisted_23, vue.toDisplayString(`${item}`), 1)
                                    ]),
                                    vue.createElementVNode("div", _hoisted_24, [
                                      vue.createVNode(_component_el_tooltip, {
                                        class: "item",
                                        effect: "dark",
                                        content: "分享它",
                                        placement: "top-start"
                                      }, {
                                        default: vue.withCtx(() => [
                                          vue.createVNode(_component_el_button, {
                                            type: "success",
                                            size: "small",
                                            icon: "Share",
                                            circle: "",
                                            onClick: ($event) => shareReply(index)
                                          }, null, 8, ["onClick"])
                                        ]),
                                        _: 2
                                      }, 1024),
                                      vue.createVNode(_component_el_tooltip, {
                                        class: "item",
                                        effect: "dark",
                                        content: "移除",
                                        placement: "top-start"
                                      }, {
                                        default: vue.withCtx(() => [
                                          vue.createVNode(_component_el_button, {
                                            type: "danger",
                                            size: "small",
                                            icon: "DeleteFilled",
                                            circle: "",
                                            onClick: ($event) => delReply(index)
                                          }, null, 8, ["onClick"])
                                        ]),
                                        _: 2
                                      }, 1024)
                                    ])
                                  ]);
                                }), 128))
                              ])) : (vue.openBlock(), vue.createElementBlock("div", _hoisted_25, _cache[36] || (_cache[36] = [
                                vue.createElementVNode("p", null, "未设置快速回帖内容!", -1)
                              ])))
                            ])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    vue.createVNode(_component_el_col, {
                      span: 15,
                      md: { span: 15 },
                      sm: { span: 24 },
                      xs: { span: 24 },
                      style: vue.normalizeStyle({ "margin-top": windowSize.value.width < 992 ? "15px" : 0 })
                    }, {
                      default: vue.withCtx(() => [
                        vue.createVNode(_component_el_card, {
                          class: "box-card",
                          shadow: "never",
                          "body-style": { padding: "0 20px 20px" }
                        }, {
                          header: vue.withCtx(() => _cache[37] || (_cache[37] = [
                            vue.createElementVNode("span", null, "网友分享的", -1)
                          ])),
                          default: vue.withCtx(() => [
                            vue.withDirectives((vue.openBlock(), vue.createBlock(_component_el_table, {
                              ref: "filterTable",
                              data: systemList.value,
                              size: "small",
                              stripe: "",
                              onSortChange: sortChange
                            }, {
                              default: vue.withCtx(() => [
                                vue.createVNode(_component_el_table_column, {
                                  prop: "replyId",
                                  label: "ID",
                                  width: "50",
                                  align: "center"
                                }),
                                vue.createVNode(_component_el_table_column, {
                                  prop: "content",
                                  label: "内容"
                                }, {
                                  default: vue.withCtx((scope) => [
                                    _ctx.$app.isNew(scope.row.created) ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_26, [
                                      vue.createTextVNode(vue.toDisplayString(scope.row.content) + " ", 1),
                                      vue.createVNode(_component_el_tooltip, {
                                        class: "item",
                                        effect: "dark",
                                        content: "7天内新增",
                                        placement: "top-start"
                                      }, {
                                        default: vue.withCtx(() => [
                                          vue.createVNode(_component_el_tag, {
                                            type: "primary",
                                            effect: "plain",
                                            size: "small",
                                            round: "",
                                            style: { "transform": "scale(0.7)" }
                                          }, {
                                            default: vue.withCtx(() => _cache[38] || (_cache[38] = [
                                              vue.createTextVNode(" NEW ")
                                            ])),
                                            _: 1
                                          })
                                        ]),
                                        _: 1
                                      })
                                    ])) : vue.createCommentVNode("", true)
                                  ]),
                                  _: 1
                                }),
                                vue.createVNode(_component_el_table_column, {
                                  prop: "likeCount",
                                  sortable: "custom",
                                  width: "70",
                                  align: "center",
                                  label: "点赞"
                                }, {
                                  default: vue.withCtx((scope) => [
                                    vue.createVNode(_component_el_tag, {
                                      effect: "light",
                                      type: "info",
                                      size: "small"
                                    }, {
                                      default: vue.withCtx(() => [
                                        vue.createTextVNode(vue.toDisplayString(scope.row.likeCount), 1)
                                      ]),
                                      _: 2
                                    }, 1024)
                                  ]),
                                  _: 1
                                }),
                                vue.createVNode(_component_el_table_column, {
                                  label: "操作",
                                  width: "100",
                                  align: "center"
                                }, {
                                  default: vue.withCtx((scope) => [
                                    vue.createVNode(_component_el_tooltip, {
                                      class: "item",
                                      effect: "dark",
                                      content: "给个赞",
                                      placement: "top-start"
                                    }, {
                                      default: vue.withCtx(() => [
                                        vue.createVNode(_component_el_button, {
                                          type: "success",
                                          size: "small",
                                          icon: "Pointer",
                                          circle: "",
                                          onClick: ($event) => likeReply(scope.$index)
                                        }, null, 8, ["onClick"])
                                      ]),
                                      _: 2
                                    }, 1024),
                                    vue.createVNode(_component_el_tooltip, {
                                      class: "item",
                                      effect: "dark",
                                      content: "收藏进我的",
                                      placement: "top-start"
                                    }, {
                                      default: vue.withCtx(() => [
                                        vue.createVNode(_component_el_button, {
                                          type: "danger",
                                          size: "small",
                                          icon: "StarFilled",
                                          circle: "",
                                          onClick: ($event) => collectReply(scope.$index)
                                        }, null, 8, ["onClick"])
                                      ]),
                                      _: 2
                                    }, 1024)
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }, 8, ["data"])), [
                              [_directive_loading, loading.value]
                            ]),
                            vue.createVNode(_component_el_pagination, {
                              background: "",
                              layout: "prev, pager, next",
                              size: windowSize.value.width <= 640 ? "small" : "default",
                              "page-size": 10,
                              "pager-count": 5,
                              onCurrentChange: currentPageChange,
                              total: systemListCount.value
                            }, null, 8, ["size", "total"])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["style"])
                  ]),
                  _: 1
                }),
                vue.createElementVNode("div", _hoisted_27, [
                  vue.createVNode(_component_el_input, {
                    placeholder: "请输入新的回复内容",
                    modelValue: newReply.value,
                    "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => newReply.value = $event),
                    autosize: { minRows: 1, maxRows: 3 },
                    maxlength: "100",
                    "show-word-limit": true,
                    resize: "none",
                    clearable: "",
                    class: "input-with-select"
                  }, {
                    append: vue.withCtx(() => [
                      vue.createVNode(_component_el_button, {
                        icon: "Plus",
                        onClick: addReply
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ])
              ])) : vue.createCommentVNode("", true)
            ]),
            _: 1
          })
        ]);
      };
    }
  };
  const Set = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-a7c82856"]]);
  const Util = {
    install: (app2, options) => {
      const eventBus = {
        events: {},
        emit(event, ...args) {
          if (this.events[event]) {
            this.events[event].forEach((callback) => callback(...args));
          }
        },
        on(event, callback) {
          if (!this.events[event]) {
            this.events[event] = [];
          }
          this.events[event].push(callback);
        },
        off(event, callback) {
          if (this.events[event]) {
            this.events[event] = this.events[event].filter(
              (cb) => cb !== callback
            );
          }
        }
      };
      app2.config.globalProperties.$emit = eventBus.emit.bind(eventBus);
      app2.config.globalProperties.$on = eventBus.on.bind(eventBus);
      app2.config.globalProperties.$off = eventBus.off.bind(eventBus);
      app2.config.globalProperties.$storage = {
        storageKey: "QuickReply",
        userStorageKey: "QuickReplyUser",
        set(value) {
          _GM_setValue(this.storageKey, value);
        },
        get() {
          return _GM_getValue(this.storageKey, []);
        },
        getAll() {
          let keyList = _GM_listValues();
          let all = {};
          keyList.forEach((key) => {
            all[key] = _GM_getValue(key, "");
          });
          return all;
        },
        setAll(data) {
          for (let key in data) {
            _GM_setValue(key, data[key]);
          }
        },
        setUserInfo(key, value) {
          let fullKey = `${this.userStorageKey}.${key}`;
          _GM_setValue(fullKey, typeof value === "boolean" ? value : value || "");
        },
        getUserInfo(key) {
          let fullKey = `${this.userStorageKey}.${key}`;
          return _GM_getValue(fullKey, "");
        },
        async uploadToWebDAV(data, filename) {
          const webdavConfig = this.getUserInfo("webdavConfig");
          if (!webdavConfig || !webdavConfig.enabled)
            return false;
          let baseUrl = webdavConfig.url;
          baseUrl = baseUrl.replace(/\/+$/, "");
          baseUrl = `${baseUrl}/bbs_quickreply`;
          const safeFilename = filename.startsWith("/") ? filename.substring(1) : filename;
          const fullUrl = `${baseUrl}/${safeFilename}`;
          console.log("准备上传文件到WebDAV:", fullUrl);
          try {
            await this.ensureWebDAVDirectory();
            return new Promise((resolve, reject) => {
              _GM_xmlhttpRequest({
                method: "PUT",
                url: fullUrl,
                headers: {
                  "Authorization": "Basic " + btoa(webdavConfig.username + ":" + webdavConfig.password),
                  "Content-Type": "application/json; charset=utf-8",
                  "Accept": "*/*"
                },
                data: JSON.stringify(data),
                onload: function(response) {
                  console.log("WebDAV上传响应:", response.status, response.statusText);
                  if (response.status >= 200 && response.status < 300) {
                    console.log("WebDAV上传成功:", fullUrl);
                    resolve(true);
                  } else {
                    console.error("WebDAV 上传失败:", response);
                    let errorMsg = "上传失败";
                    try {
                      const parser = new DOMParser();
                      const xmlDoc = parser.parseFromString(response.responseText, "text/xml");
                      const message = xmlDoc.querySelector("s\\:message");
                      if (message) {
                        errorMsg += ": " + message.textContent;
                      } else {
                        switch (response.status) {
                          case 401:
                            errorMsg += ": 认证失败,请检查用户名和密码";
                            break;
                          case 403:
                            errorMsg += ": 没有权限,请检查 WebDAV 设置";
                            break;
                          case 404:
                            errorMsg += ": 路径不存在,请检查 WebDAV 地址";
                            break;
                          case 405:
                            errorMsg += ": 不允许此操作,请检查 WebDAV 权限";
                            break;
                          default:
                            errorMsg += ": " + (response.statusText || "服务器返回状态码 " + response.status);
                        }
                      }
                    } catch (e) {
                      errorMsg += ": " + (response.statusText || "状态码: " + response.status);
                    }
                    reject(new Error(errorMsg));
                  }
                },
                onerror: function(error) {
                  console.error("WebDAV上传网络错误:", error);
                  reject(new Error("上传失败: " + (error.message || "网络错误")));
                },
                ontimeout: function() {
                  console.error("WebDAV上传请求超时");
                  reject(new Error("上传失败: 请求超时"));
                }
              });
            });
          } catch (error) {
            console.error("WebDAV上传过程中出错:", error);
            throw error;
          }
        },
        async downloadFromWebDAV(filename) {
          const webdavConfig = this.getUserInfo("webdavConfig");
          if (!webdavConfig || !webdavConfig.enabled)
            return null;
          let baseUrl = webdavConfig.url;
          baseUrl = baseUrl.replace(/\/+$/, "");
          baseUrl = `${baseUrl}/bbs_quickreply`;
          const safeFilename = filename.startsWith("/") ? filename.substring(1) : filename;
          const fullUrl = `${baseUrl}/${safeFilename}`;
          console.log("正在从WebDAV下载文件:", fullUrl);
          return new Promise((resolve, reject) => {
            _GM_xmlhttpRequest({
              method: "GET",
              url: fullUrl,
              headers: {
                "Authorization": "Basic " + btoa(webdavConfig.username + ":" + webdavConfig.password),
                "Content-Type": "application/json",
                "Accept": "application/json, text/plain, */*"
              },
              responseType: "text",
              onload: function(response) {
                console.log("WebDAV下载响应:", response.status, response.statusText);
                if (response.status >= 200 && response.status < 300) {
                  try {
                    if (!response.responseText || response.responseText.trim() === "") {
                      console.error("WebDAV响应内容为空");
                      reject(new Error("下载的文件内容为空"));
                      return;
                    }
                    const parsedData = JSON.parse(response.responseText);
                    console.log("WebDAV下载成功，数据已解析");
                    resolve(parsedData);
                  } catch (e) {
                    console.error("解析WebDAV响应失败:", e, "响应内容:", response.responseText.substring(0, 100) + "...");
                    reject(new Error("解析响应失败: " + e.message));
                  }
                } else if (response.status === 404) {
                  console.warn("WebDAV文件不存在:", fullUrl);
                  resolve(null);
                } else {
                  console.error("WebDAV下载失败:", response.status, response.statusText);
                  reject(new Error("下载失败: 状态码 " + response.status + " " + response.statusText));
                }
              },
              onerror: function(error) {
                console.error("WebDAV请求出错:", error);
                reject(new Error("下载失败: 网络错误"));
              },
              ontimeout: function() {
                console.error("WebDAV请求超时");
                reject(new Error("下载失败: 请求超时"));
              }
            });
          }).catch((error) => {
            console.error("WebDAV 下载失败:", error);
            throw error;
          });
        },
        async uploadList() {
          let proxy = app2.config.globalProperties;
          let userId = proxy.$storage.getUserInfo("userId");
          let myList = proxy.$storage.get() || [];
          let webdavConfig = this.getUserInfo("webdavConfig");
          if (userId === "webdav_user" && webdavConfig && webdavConfig.enabled) {
            if (await this.uploadToWebDAV(myList, "quickreply_list.json")) {
              proxy.$message.success("WebDAV 上传成功");
              return true;
            }
            proxy.$message.error("WebDAV 上传失败");
            return false;
          }
          if (!userId) {
            proxy.$message.error("请先登录");
            return false;
          }
          if (myList.length == 0) {
            proxy.$message.error("无可同步数据");
            return false;
          }
          proxy.$api.upQuickReplyList({
            userId,
            list: myList
          }).then((res) => {
            proxy.$message.success("上传成功");
          }).catch((err) => {
            proxy.$message.error(err.message);
          });
        },
        async downloadList() {
          let proxy = app2.config.globalProperties;
          let userId = proxy.$storage.getUserInfo("userId");
          let webdavConfig = this.getUserInfo("webdavConfig");
          if (userId === "webdav_user" && webdavConfig && webdavConfig.enabled) {
            try {
              await this.ensureWebDAVDirectory();
              const data = await this.downloadFromWebDAV("quickreply_list.json");
              if (data) {
                proxy.$storage.set(data);
                proxy.$message.success("WebDAV 下载成功");
                return data;
              } else {
                const currentList = proxy.$storage.get() || [];
                if (currentList.length > 0) {
                  await this.uploadToWebDAV(currentList, "quickreply_list.json");
                  proxy.$message.warning("WebDAV 中不存在数据，已上传当前数据");
                  return currentList;
                } else {
                  proxy.$message.warning("WebDAV 中不存在数据，且本地无数据可上传");
                  return [];
                }
              }
            } catch (error) {
              console.error("WebDAV 下载列表失败:", error);
              proxy.$message.error(`WebDAV 下载失败: ${error.message}`);
              return false;
            }
          }
          if (!userId) {
            proxy.$message.error("请先登录");
            return false;
          }
          let res = await proxy.$api.downQuickReplyList({
            userId
          });
          if (res.code == 0) {
            if (res.data.length == 0) {
              proxy.$message.error("云端无数据");
            } else {
              proxy.$storage.set(res.data);
              proxy.$message.success("下载成功");
              return res.data;
            }
          } else {
            proxy.$message.error(res.message);
          }
        },
        async uploadAll() {
          let proxy = app2.config.globalProperties;
          let userId = proxy.$storage.getUserInfo("userId");
          let webdavConfig = this.getUserInfo("webdavConfig");
          if (userId === "webdav_user" && webdavConfig && webdavConfig.enabled) {
            const allConfig = proxy.$storage.getAll() || {};
            if (Object.keys(allConfig).length === 0) {
              proxy.$message.error("无可备份数据");
              return false;
            }
            const encryptedData = {
              options: proxy.$tools.encodeStr(JSON.stringify(allConfig))
            };
            if (await this.uploadToWebDAV(encryptedData, "quickreply_all.json")) {
              proxy.$message.success("WebDAV 备份成功");
              return true;
            }
            proxy.$message.error("WebDAV 备份失败");
            return false;
          }
          if (!userId) {
            proxy.$message.error("请先登录");
            return false;
          }
          let allData = proxy.$storage.getAll() || {};
          if (Object.keys(allData).length === 0) {
            proxy.$message.error("无可备份数据");
            return false;
          }
          let res = await proxy.$api.upUserAll({
            userId,
            options: proxy.$tools.encodeStr(JSON.stringify(allData))
          });
          if (res.code == 0) {
            proxy.$message.success("备份成功");
            return true;
          } else {
            proxy.$message.error(res.message);
            return false;
          }
        },
        async downloadAll() {
          let proxy = app2.config.globalProperties;
          let userId = proxy.$storage.getUserInfo("userId");
          let webdavConfig = this.getUserInfo("webdavConfig");
          if (userId === "webdav_user" && webdavConfig && webdavConfig.enabled) {
            try {
              await this.ensureWebDAVDirectory();
              const data = await this.downloadFromWebDAV("quickreply_all.json");
              if (data && data.options) {
                try {
                  console.log("开始解析WebDAV全量数据...");
                  const decryptedOptions = JSON.parse(proxy.$tools.decodeStr(data.options));
                  proxy.$storage.setAll(decryptedOptions);
                  console.log("WebDAV全量数据已恢复到本地存储");
                  setTimeout(() => {
                    proxy.$emit("dataRestored", decryptedOptions);
                    console.log("已发送dataRestored事件，通知组件更新");
                  }, 100);
                  proxy.$message.success("WebDAV 恢复成功");
                  return decryptedOptions;
                } catch (e) {
                  console.error("解析WebDAV全量数据失败:", e);
                  proxy.$message.error(`解析数据失败: ${e.message}`);
                  return false;
                }
              } else {
                const allConfig = proxy.$storage.getAll() || {};
                if (Object.keys(allConfig).length > 0) {
                  try {
                    const encryptedData = {
                      options: proxy.$tools.encodeStr(JSON.stringify(allConfig))
                    };
                    await this.uploadToWebDAV(encryptedData, "quickreply_all.json");
                    proxy.$message.success("WebDAV 首次备份成功，已上传当前配置");
                    return allConfig;
                  } catch (e) {
                    console.error("首次上传WebDAV数据失败:", e);
                    proxy.$message.error(`首次备份失败: ${e.message}`);
                    return false;
                  }
                } else {
                  proxy.$message.warning("WebDAV 中不存在全量数据，且本地无配置可上传");
                  return false;
                }
              }
            } catch (error) {
              console.error("WebDAV 下载全量数据失败:", error);
              proxy.$message.error(`WebDAV 恢复失败: ${error.message}`);
              return false;
            }
          }
          if (!userId) {
            proxy.$message.error("请先登录");
            return false;
          }
          let res = await proxy.$api.downUserAll({
            userId
          });
          if (res.code == 0) {
            proxy.$storage.setAll(res.data);
            setTimeout(() => {
              proxy.$emit("dataRestored", res.data);
              console.log("已发送dataRestored事件，通知组件更新");
            }, 100);
            proxy.$message.success("恢复成功");
            return res.data;
          } else {
            proxy.$message.error(res.message);
            return false;
          }
        },
        async ensureWebDAVDirectory() {
          const webdavConfig = this.getUserInfo("webdavConfig");
          if (!webdavConfig || !webdavConfig.enabled)
            return false;
          let baseUrl = webdavConfig.url;
          baseUrl = baseUrl.replace(/\/+$/, "");
          const dirUrl = `${baseUrl}/bbs_quickreply`;
          console.log("准备确保WebDAV目录存在:", dirUrl);
          try {
            const exists = await this.checkDirectoryExists(dirUrl, webdavConfig);
            if (exists) {
              console.log("WebDAV目录已存在:", dirUrl);
              return true;
            }
            console.log("WebDAV目录不存在，尝试创建:", dirUrl);
            await new Promise((resolve, reject) => {
              _GM_xmlhttpRequest({
                method: "MKCOL",
                url: dirUrl,
                headers: {
                  "Authorization": "Basic " + btoa(webdavConfig.username + ":" + webdavConfig.password)
                },
                onload: function(response) {
                  console.log("创建WebDAV目录响应:", response.status, response.statusText);
                  if (response.status >= 200 && response.status < 300 || response.status === 405) {
                    resolve(true);
                  } else {
                    reject(new Error("创建目录失败: " + (response.statusText || "服务器返回状态码 " + response.status)));
                  }
                },
                onerror: function(error) {
                  reject(new Error("创建目录失败: " + (error.message || "网络错误")));
                }
              });
            });
            console.log("WebDAV目录创建成功:", dirUrl);
            return true;
          } catch (error) {
            if (error.message.includes("405")) {
              console.log("WebDAV目录已存在,无需创建");
              return true;
            }
            console.error("确保WebDAV目录存在时出错:", error);
            throw error;
          }
        },
        async checkDirectoryExists(url, webdavConfig) {
          try {
            const response = await new Promise((resolve, reject) => {
              _GM_xmlhttpRequest({
                method: "PROPFIND",
                url,
                headers: {
                  "Authorization": "Basic " + btoa(webdavConfig.username + ":" + webdavConfig.password),
                  "Depth": "0",
                  "Content-Type": "application/xml"
                },
                onload: function(response2) {
                  resolve(response2);
                },
                onerror: function(error) {
                  reject(error);
                }
              });
            });
            return response.status >= 200 && response.status < 300;
          } catch (error) {
            console.warn("检查目录是否存在失败:", error);
            return false;
          }
        },
        // 获取所有用户数据（用于剪贴板备份）
        getAllUserData() {
          const allData = this.getAll();
          if (Object.keys(allData).length === 0) {
            return {};
          }
          return allData;
        },
        // 从对象恢复所有用户数据（用于剪贴板恢复）
        restoreAllUserData(data) {
          if (!data || Object.keys(data).length === 0) {
            console.error("无效的恢复数据");
            return false;
          }
          try {
            this.setAll(data);
            console.log("数据已从剪贴板恢复到本地存储");
            return true;
          } catch (error) {
            console.error("恢复数据失败:", error);
            return false;
          }
        }
      }, // 全局
      app2.config.globalProperties.$app = {
        getName() {
          return _GM_info["script"]["name"];
        },
        getVersion: function() {
          return _GM_info["script"]["version"];
        },
        systemRole: "你是一个互联网高手，常年混迹于各大论坛，对所有内容都感兴趣，并且热衷于回复每一篇帖子，回复风格：简短、睿智、一语中的，又不失俏皮诙谐",
        prompt: "请根据帖子标题：{{title}}和帖子内容：{{content}}，进行回帖。务必直接给出回帖内容，不要包含其他无关内容",
        contentLengthLimit: 500,
        debug: false,
        isNew: function(timestamp) {
          if (!timestamp)
            return false;
          let number = 3600 * 24 * 7;
          return parseInt((/* @__PURE__ */ new Date()).getTime() / 1e3) - timestamp <= number;
        }
      };
      app2.config.globalProperties.$tools = {
        encodeStr: function(str) {
          let encoder = new TextEncoder();
          str = encoder.encode(str);
          return btoa(String.fromCharCode.apply(null, str));
        },
        decodeStr: function(str) {
          var byteCharacters = atob(str);
          var byteArray = new Uint8Array(byteCharacters.length);
          for (var i = 0; i < byteCharacters.length; i++) {
            byteArray[i] = byteCharacters.charCodeAt(i);
          }
          var decoder = new TextDecoder();
          return decoder.decode(byteArray);
        },
        log: function(...args) {
          if (app2.config.globalProperties.$app.debug) {
            console.log(...args);
          }
        }
      };
    }
  };
  const app = vue.createApp(App);
  for (const [key, component] of Object.entries(ElementPlusIconsVue__namespace)) {
    app.component(key, component);
  }
  app.component("app-set-ai", AI);
  app.component("app-set", Set);
  app.component("app-login", _sfc_main$1);
  app.use(ElementPlus, {
    locale: zhCn,
    size: "default"
  });
  app.use(Util);
  app.use(Api);
  app.mount(
    (() => {
      const safeInsertBefore = (parent, node, beforeNode = null, logName = "") => {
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
      const $fastposteditor = document.querySelector("#fastposteditor");
      const $postbox = document.querySelector("#postbox");
      const $appRoot = document.createElement("div");
      if ($fastposteditor) {
        safeInsertBefore($fastposteditor, $appRoot, $fastposteditor.childNodes[0], "#fastposteditor");
      }
      if ($postbox) {
        $appRoot.style.paddingTop = "15px";
        safeInsertBefore($postbox, $appRoot, $postbox.childNodes[4], "#postbox");
      }
      const $editorBody = document.querySelector(".comment-container");
      if ($editorBody) {
        $appRoot.style.padding = "15px 15px 0";
        $editorBody.appendChild($appRoot);
      }
      let discourseResizeObserver = null;
      let lastPanelHeight = "";
      const setPanelHeightVar = (heightPx) => {
        if (lastPanelHeight === heightPx) {
          return;
        }
        lastPanelHeight = heightPx;
        document.documentElement.style.setProperty("--bqr-panel-height", heightPx);
      };
      const updatePanelHeightVar = () => {
        const inReplyArea = Boolean($appRoot.closest("#reply-control .reply-area"));
        const height = inReplyArea ? $appRoot.offsetHeight : 0;
        setPanelHeightVar(`${height}px`);
      };
      const findDiscourseMountTarget = ($replyArea) => {
        const $wmdControls = $replyArea.querySelector(".wmd-controls");
        if ($wmdControls && $wmdControls.parentNode && $wmdControls !== $appRoot && !$appRoot.contains($wmdControls)) {
          return { parent: $wmdControls.parentNode, anchor: $wmdControls, label: ".wmd-controls" };
        }
        const fallbackSelectors = [
          ".d-editor",
          ".d-editor-container",
          ".d-editor-textarea-column",
          ".d-editor-textarea-wrapper",
          ".ProseMirror-container",
          ".ProseMirror",
          "textarea.d-editor-input",
          ".composer-footer",
          ".submit-panel"
        ];
        for (const selector of fallbackSelectors) {
          const $anchor = $replyArea.querySelector(selector);
          if ($anchor && $anchor.parentNode && $anchor !== $appRoot && !$appRoot.contains($anchor)) {
            return { parent: $anchor.parentNode, anchor: $anchor, label: selector };
          }
        }
        return { parent: $replyArea, anchor: null, label: ".reply-area" };
      };
      const mountToReplyControl = ($rc) => {
        if (!discourseResizeObserver && typeof ResizeObserver === "function") {
          discourseResizeObserver = new ResizeObserver(updatePanelHeightVar);
          discourseResizeObserver.observe($appRoot);
        }
        if ($appRoot.style.padding) {
          $appRoot.style.padding = "";
        }
        const $replyArea = $rc.querySelector(".reply-area");
        if ($replyArea) {
          const { parent: $targetParent, anchor: $anchor, label } = findDiscourseMountTarget($replyArea);
          $appRoot.classList.remove("quickReplyDiscourseOuter");
          $appRoot.classList.add("quickReplyDiscourseInner");
          if ($appRoot.parentNode === $targetParent && $appRoot.nextElementSibling === ($anchor || null)) {
            updatePanelHeightVar();
            return;
          }
          safeInsertBefore($targetParent, $appRoot, $anchor, label);
          updatePanelHeightVar();
          return;
        }
        $appRoot.classList.remove("quickReplyDiscourseInner");
        $appRoot.classList.add("quickReplyDiscourseOuter");
        if ($appRoot.parentNode !== $rc || $rc.firstElementChild !== $appRoot) {
          safeInsertBefore($rc, $appRoot, $rc.firstChild, "#reply-control");
        }
        setPanelHeightVar("0px");
      };
      let discourseRc = null;
      let discourseScheduled = false;
      const tryMountDiscourse = () => {
        const $rc = discourseRc && discourseRc.isConnected ? discourseRc : document.querySelector("#reply-control");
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
      const $replyBox = document.querySelector("#reply-box");
      if ($replyBox) {
        $appRoot.style.padding = "15px 15px 0";
        safeInsertBefore($replyBox, $appRoot, $replyBox.childNodes[2], "#reply-box");
      }
      const $composerBox = document.querySelector("#composer");
      if ($composerBox) {
        const $composerInner = $composerBox.querySelector(".Composer");
        $appRoot.style.padding = "15px 15px 0";
        safeInsertBefore($composerInner, $appRoot, $composerInner && $composerInner.childNodes[2], "#composer .Composer");
      }
      const pickSbReplyPanel = () => {
        return document.querySelector("#reply.reply-panel") || document.querySelector(".reply-inline .reply-panel") || document.querySelector(".reply-panel");
      };
      const injectSbSpacingStyle = () => {
        if (document.getElementById("quickReplySbSpacing")) {
          return;
        }
        const $style = document.createElement("style");
        $style.id = "quickReplySbSpacing";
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
        if (!$panel || $panel.querySelector(".reply-login-box")) {
          return false;
        }
        const $head = $panel.querySelector(".reply-panel-head");
        $appRoot.classList.add("quickReplyBoxSb");
        $appRoot.style.padding = "10px 16px 0";
        injectSbSpacingStyle();
        return safeInsertBefore($panel, $appRoot, $head ? $head.nextSibling : $panel.firstChild, ".reply-panel");
      };
      if (location.host.indexOf("sb.sb") > -1) {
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

})(ElementPlusIconsVue, ElementPlus, Vue);
