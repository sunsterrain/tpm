/** The "Citrus Sunset" theme: its colours and its rules. */
const themeColors = `:root {
        --light-bg: #f2f2fc;
        --border-color: #d1d5db;
        --main-accent-color: #ed6126;
        --main-accent-hover-color: #c95323;
        --light-accent-color: #ff9750;
        --positive-color: #d9f99d;
        --strong-text-color: #1a2e05;
        --highlight-color: #84cc16;
        --background-darker: #2d2d3c;
        --secondary-bg-color: #f5f7fd;
        --tertiary-bg-color: #3e3e53;
        --dark-hover-color: #14142c;
        --contrast-high-color: #ffad68;
        --contrast-med-color: #945632;
        --contrast-light-color: #a36d56;
        --light-text-color: #a1999d;
        --active-element-color: #5e6774;
        --active-element-hover-color: #fcd9bc;
        --message-background-color: #fc9243;
        --ai-response-color: #d9d9f5;
        --highlight-responsive-color: #293341;
        --bright-highlight-bg-color: #fee7db;
        --pale-highlight-color: #d1d1f4;
        --dark-accent-color: #51516d;
        --positive-accent-color: #a3e635;
        --deep-neutral-color: #3b4451;
        --mid-tone-neutral-color: #484f5c;
        --dark-tone-neutral-color: #2c333f;
        --warm-accent-color: #ee8e50;
        --deep-subdued-color: #323b49;
        --vibrant-accent-color: #bef264;
        --soft-focus-color: #3c3c51;
        --deep-accent-color: #5b21b6;
        --extra-dark-accent-color: #18183d;
        --soft-accent-color: #c4b5fd;
        --vibrant-accent-1-color: #7c3aed;
        --vibrant-accent-2-color: #65a30d;
        --light-neutral-color: #f5f3ff;
        --subdued-accent-color: #333c49;
      }
`;

const pageAndProfileRules = `      body {
        background: var(--light-bg) !important;
      }
      .custom-theme [data-element-id='chat-space-end-part'] {
        background: var(--light-bg);
      }
      .custom-theme [data-element-id='user-profile-button'] {
        background: white;
        border-radius: 20px;
        border: none;
      }
      .dark body {
        background: var(--background-darker) !important;
      }
      .custom-theme [data-element-id='chat-space-beginning-part'] {
        background: var(--secondary-bg-color);
        box-shadow: var(--pale-highlight-color) 0px 1px 2px 0px;
      }
      .dark .custom-theme [data-element-id='chat-space-beginning-part'] {
        box-shadow: var(--dark-accent-color) 0px 1px 2px 0px;
      }
      
      .dark .custom-theme [data-element-id='chat-space-beginning-part'] {
        background: var(--tertiary-bg-color);
      }
      .dark .custom-theme [data-element-id='chat-space-end-part'] {
        background: var(--background-darker);
      }
      .custom-theme [data-element-id='user-profile-image-container'] {
        background: transparent;
      }
      .custom-theme [data-element-id='user-profile-symbol'] {
        fill: var(--light-accent-color);
      }
`;

const chatStartRules = `      .custom-theme [data-element-id='model-setting-button-main'] {
        background: white;
        border-radius: 20px;
        border: none;
      }
      .custom-theme [data-element-id='plugins-button'] {
        background: white;
        border-radius: 20px;
        border: none;
      }
      .dark .custom-theme [data-element-id='user-profile-button'] {
        background: var(--dark-hover-color);
      }
      .dark .custom-theme [data-element-id='user-profile-button']:hover {
        background: var(--dark-hover-color);
      }
      .dark .custom-theme [data-element-id='model-setting-button-main'] {
        background: var(--dark-hover-color);
      }
      .dark .custom-theme [data-element-id='model-setting-button-main']:hover {
        background: var(--dark-hover-color);
      }
      .dark .custom-theme [data-element-id='plugins-button'] {
        background: var(--dark-hover-color);
      }
      .dark .custom-theme [data-element-id='plugins-button']:hover {
        background: var(--dark-hover-color);
      }
      .dark .custom-theme [data-element-id='plugins-button-checkbox-container'] {
        background: var(--dark-hover-color);
      }
      .dark .custom-theme [data-element-id='plugins-info-button'] {
        background: var(--dark-hover-color);
      }
      .dark .custom-theme [data-element-id='plugins-button-checkbox-container']:hover {
        background: var(--dark-hover-color);
      }
      .dark .custom-theme [data-element-id='plugins-info-button']:hover {
        background: var(--dark-hover-color);
      }
      .dark .custom-theme [data-element-id='output-setting-options-container'] select {
        background: var(--background-darker);
      }
      
      .dark .custom-theme [data-element-id='output-setting-options-container'] label {
        background: var(--contrast-high-color) !important;
        color: var(--contrast-med-color) !important;
      }
      
      .custom-theme [data-element-id='plugins-button-checkbox-container'] {
        background: white;
        border-radius: 20px 0 0 20px;
        border: none;
      }
      .custom-theme [data-element-id='plugins-info-button'] {
        background: white;
        border-radius: 0 20px 20px 0;
        border: none;
      }
      .custom-theme [data-element-id='plugins-switch-enabled'] {
        background: var(--main-accent-color);
      }
      .custom-theme [data-element-id='select-character-button'] {
        background: var(--positive-color);
        border-radius: 20px;
      }
      .custom-theme [data-element-id='select-character-button']:hover {
        background: var(--positive-accent-color);
      }
      .custom-theme [data-element-id='select-character-button'] * {
        color: var(--strong-text-color) !important;
      }
      .custom-theme [data-element-id='prompt-library-button'] {
        background: var(--main-accent-color);
        border-radius: 20px;
      }
      .custom-theme [data-element-id='prompt-library-button']:hover {
        background: var(--main-accent-hover-color);
      }
      .custom-theme [data-element-id='prompt-library-button'] * {
        color: white !important;
      }
      .custom-theme [data-element-id='user-profile-title'] {
        color: var(--contrast-light-color);
      }
      .custom-theme [data-element-id='user-profile-description'] {
        color: var(--light-text-color);
      }
      .custom-theme [data-element-id='model-name'] {
        color: var(--contrast-light-color);
      }
      .custom-theme [data-element-id='temperature-info'] {
        color: var(--light-text-color);
      }
      .custom-theme [data-element-id='plugins-title'] {
        color: var(--contrast-light-color);
      }
      .custom-theme [data-element-id='plugins-description'] {
        color: var(--light-text-color);
      }
      .custom-theme [data-element-id='plugins-button']:hover [data-element-id='plugins-sandbox-symbol'] {
        color: var(--highlight-color) !important;
      }
      .custom-theme [data-element-id='brand-name'] {
        color: black;
        font-weight: 800;
        font-size: 20px;
      }
      .custom-theme [data-element-id='brand-icon'] {
        display: none;
      }
      .custom-theme [data-element-id='brand-tagline'] {
        font-size: 15px;
      }
      
`;

const chatInputRules = `      .custom-theme [data-element-id='chat-input-textbox-container'] {
        border-radius: 30px;
        background: white;
        overflow: hidden;
      }
      .custom-theme [data-element-id='search-shortcut-button'] {
        border: none;
        border-right: solid 1px var(--border-color);
        border-radius: 0;
        color: var(--strong-text-color);
      }
      
      .dark .custom-theme [data-element-id='search-shortcut-button'] * {
        color: var(--border-color) !important;
      }
      
      .custom-theme [data-element-id='search-shortcut-button'] * {
        color: var(--strong-text-color) !important;
      }
      .custom-theme [data-element-id='search-shortcut-button']:hover {
        border-right: solid 1px var(--highlight-color);
      }
      .dark .custom-theme [data-element-id='search-shortcut-button']:hover {
        border-right: solid 1px var(--highlight-color);
      }
      .custom-theme [data-element-id='search-shortcut-button']:hover * {
        color: var(--highlight-color) !important;
      }
      .custom-theme [data-element-id='chat-input-textbox'] {
        border-radius: 30px;
        background: white;
        border: solid 2px var(--light-bg);
      }
      
      .dark .custom-theme [data-element-id='chat-input-textbox'] {
        border: solid 2px var(--background-darker);
      }
      .dark .custom-theme [data-element-id='chat-input-textbox']:focus {
        border: solid 2px var(--light-accent-color);
        outline: none;
        box-shadow: none;
      }
      .custom-theme [data-element-id='chat-input-textbox']:focus {
        border: solid 2px var(--light-accent-color);
        outline: none;
        box-shadow: none;
      }
      
      .custom-theme [data-element-id='output-settings-button'],
      .custom-theme [data-element-id='prompt-library-small-button'] * {
        color: var(--main-accent-color) !important;
      }
`;

const outputSettingsRules = `      .custom-theme [data-element-id='output-settings-button-clicked'] {
        background: var(--main-accent-color);
      }
      .custom-theme [data-element-id='output-language-setting-title'] {
        background: var(--bright-highlight-bg-color);
        color: var(--contrast-light-color);
        border-radius: 20px;
      }
      .custom-theme [data-element-id='output-language-setting-options']:focus {
        box-shadow: 0 0 0 2px var(--contrast-light-color);
      }
      .custom-theme [data-element-id='output-tone-setting-title'] {
        background: var(--bright-highlight-bg-color);
        color: var(--contrast-light-color);
        border-radius: 20px;
      }
      .custom-theme [data-element-id='output-tone-setting-options']:focus {
        box-shadow: 0 0 0 2px var(--contrast-light-color);
      }
      .custom-theme [data-element-id='output-writing-setting-title'] {
        background: var(--bright-highlight-bg-color);
        color: var(--contrast-light-color);
        border-radius: 20px;
      }
      .custom-theme [data-element-id='output-writing-setting-options']:focus {
        box-shadow: 0 0 0 2px var(--contrast-light-color);
      }
      .custom-theme [data-element-id='output-format-setting-title'] {
        background: var(--bright-highlight-bg-color);
        color: var(--contrast-light-color);
        border-radius: 20px;
      }
      .custom-theme [data-element-id='output-format-setting-options']:focus {
        box-shadow: 0 0 0 2px var(--contrast-light-color);
      }
      
      .custom-theme [data-element-id='voice-input-button'] {
        margin-left: 4px;
      }
      
      .custom-theme [data-element-id='voice-input-button'],
      .custom-theme [data-element-id='upload-document-button'] {
        background: var(--contrast-high-color);
        color: var(--contrast-med-color);
        box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;
      }
      .custom-theme [data-element-id='voice-input-button']:hover,
      .custom-theme [data-element-id='upload-document-button']:hover {
        background: var(--active-element-hover-color);
      }
      .dark .custom-theme [data-element-id='voice-input-button'],
      .dark .custom-theme [data-element-id='upload-document-button'] {
        background: var(--contrast-high-color);
        color: var(--contrast-med-color);
        box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;
      }
      .dark .custom-theme [data-element-id='voice-input-button']:hover,
      .dark .custom-theme [data-element-id='upload-document-button']:hover {
        background: var(--active-element-hover-color);
      }
      
      .custom-theme [data-element-id='send-button'] {
        background: var(--main-accent-color);
      }
      .custom-theme [data-element-id='send-button']:hover {
        background: var(--main-accent-hover-color);
      }
      
`;

const sidebarRules = `      .custom-theme [data-element-id='sidebar-beginning-part'] {
        background: var(--active-element-color);
      }
      .custom-theme [data-element-id='new-chat-button-in-side-bar'] {
        background: var(--light-accent-color);
        border-radius: 20px;
      }
      .custom-theme [data-element-id='new-chat-button-in-side-bar'] * {
        color: white !important;
      }
      .custom-theme [data-element-id='new-chat-button-in-side-bar']:hover {
        background: var(--main-accent-color);
      }
      .custom-theme [data-element-id='side-bar-background'] {
        background: var(--active-element-color);
      }
      .custom-theme [data-element-id='sidebar-middle-part'] {
        border-top-left-radius: 20px;
        border-top-right-radius: 23px;
        padding-top: 18px;
        background: linear-gradient(
          to top,
          var(--deep-neutral-color) 0%,
          var(--mid-tone-neutral-color) 100%
        );
      }
      .custom-theme [data-element-id='sidebar-middle-part'] > div {
        margin-left: 10px;
        margin-right: 10px;
      }
      .custom-theme [data-element-id='side-bar-footer'] {
        background: var(--dark-tone-neutral-color);
      }
      .custom-theme [data-element-id='settings-button'] {
        border-radius: 100%;
        aspect-ratio: 1/1;
        width: 2.6rem;
      }
      .custom-theme [data-element-id='settings-button']:hover * {
        color: var(--main-accent-color) !important;
      }
      .custom-theme [data-element-id='settings-button'] * {
        color: var(--warm-accent-color) !important;
      }
      .custom-theme [data-element-id='search-chats-bar'] {
        background: var(--deep-subdued-color);
        border-radius: 20px;
        padding-left: 15px;
        padding-right: 15px;
      }
      .custom-theme [data-element-id='search-chats-bar']:focus {
        box-shadow: 0 0 0 1px var(--contrast-light-color);
        outline: none;
        border-color: var(--contrast-light-color);
      }
      .custom-theme [data-element-id='create-new-folder'],
      .custom-theme [data-element-id='select-chats-symbol'],
      .custom-theme [data-element-id='tag-search-button'] {
        color: var(--vibrant-accent-color);
      }
      .custom-theme [data-element-id='create-new-folder']:hover,
      .custom-theme [data-element-id='select-chats-symbol']:hover,
      .custom-theme [data-element-id='tag-search-button']:hover {
        color: var(--positive-accent-color);
      }
      .dark .custom-theme [data-element-id='create-new-folder'],
      .dark .custom-theme [data-element-id='select-chats-symbol'],
      .dark .custom-theme [data-element-id='tag-search-button'] {
        color: var(--vibrant-accent-color);
      }
      .dark .custom-theme [data-element-id='create-new-folder']:hover,
      .dark .custom-theme [data-element-id='select-chats-symbol'],
      .dark .custom-theme [data-element-id='tag-search-button'] {
        color: var(--positive-accent-color);
      }
      
      .custom-theme [data-element-id='select-chats-button'] {
        background: var(--vibrant-accent-color);
        color: var(--strong-text-color) !important;
      }
      .custom-theme [data-element-id='select-chats-button']:hover {
        background: var(--positive-accent-color);
      }
      .custom-theme [data-element-id='select-chats-button'] * {
        color: var(--strong-text-color) !important;
      }
      
      .custom-theme [data-element-id='chat-folder']:hover * {
        color: var(--light-accent-color) !important;
      }
      .custom-theme [data-element-id='chat-folder']:hover {
        background: transparent;
      }
      .custom-theme [data-element-id='chat-folder']:focus-within {
        background: transparent;
      }
      .custom-theme [data-element-id='chat-folder']:focus-within * {
        color: var(--light-accent-color) !important;
      }
      .custom-theme [data-element-id='chat-folder'] textarea {
        color: var(--light-accent-color);
        box-shadow: 0 0 0 1.6px var(--border-outline);
      }
      
      .custom-theme [data-element-id='selected-chat-item'] {
        border-radius: 15px;
        background: var(--highlight-responsive-color);
      }
      .custom-theme [data-element-id='custom-chat-item']:hover {
        border-radius: 15px;
        background: var(--subdued-accent-color);
`;

const conversationRules = `      }
      .custom-theme [data-element-id='user-message'] {
        background: var(--message-background-color);
        border-top-left-radius: 0;
        padding: 0.5rem 1rem;
      }
      .custom-theme [data-element-id='ai-response'] {
        border-radius: 1rem;
        border-top-left-radius: 0;
        padding: 0.5rem 1rem;
      }
     
      .dark .custom-theme [data-element-id='in-message-play-button'] {
        background: var(--extra-dark-accent-color);
      }
      .dark .custom-theme [data-element-id='in-message-play-button'] * {
        color: var(--light-neutral-color) !important;
      }
      .custom-theme [data-element-id='chat-avatar-container'] {
        border-radius: 100%;
        overflow: hidden;
      }
      .custom-theme [data-element-id='response-block']:hover {
        background: var(--secondary-bg-color);
      }
      .dark .custom-theme [data-element-id='response-block']:hover {
        background: var(--soft-focus-color);
      }
      .dark .custom-theme [data-element-id='response-block'].is-pinned:hover {
        background: var(--soft-focus-color);
      }
      .custom-theme [data-element-id='chat-input-textbox-container'].editing {
        padding: 20px;
        border-radius: 10px;
      }
      .dark .custom-theme [data-element-id='chat-input-textbox-container'].editing {
        background: var(--soft-focus-color);
      }
      .custom-theme [data-element-id='edit-message-label'] {
        background: var(--vibrant-accent-1-color);
      }
      .custom-theme [data-element-id='replace-only-button'] {
        background: var(--vibrant-accent-2-color);
      }
      .custom-theme [data-element-id='replace-only-button']:hover {
        background: var(--highlight-color);
      }
      .custom-theme [data-element-id='response-block'].is-pinned {
        background: transparent;
      }
      .custom-theme [data-element-id='response-block'].is-pinned:hover {
        background: var(--secondary-bg-color);
      }
      .custom-theme [data-element-id='push-pin-symbol'] {
        left: 56px;
        top: 7px;
        width: 15px;
        transform: scaleX(-1);
        color: var(--extra-dark-accent-color);
      }
      .dark .custom-theme [data-element-id='push-pin-symbol'] {
        color: var(--extra-dark-accent-color);
      }
      .custom-theme [data-element-id='pin-message-button'] {
        transform: scaleX(-1);
      }
      .custom-theme [data-element-id='pin-message-button']:hover {
        color: var(--message-background-color);
      }
      .custom-theme [data-element-id='regenerate-message-button']:hover,
      .custom-theme [data-element-id='edit-message-button']:hover {
        color: var(--message-background-color);
      }
      .custom-theme [data-element-id='play-message-button']:hover {
        color: var(--message-background-color);
      }
      
      .custom-theme #elements-in-action-buttons > button {
        border-radius: 20px !important;
        background: var(--soft-accent-color) !important;
        box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px !important;
      }
      .custom-theme #elements-in-action-buttons > button * {
        color: var(--deep-accent-color) !important;
      }
      .dark [data-element-id='clear-context-divider']:hover {
        background: var(--soft-focus-color) !important;
      }
      
      .custom-theme [data-element-id='input-row'] {
        align-items: center;
      }
      
      .custom-theme [data-element-id='width-adjust-bar'] {
        background: var(--light-bg);
      }
      .custom-theme [data-element-id='width-adjust-bar']:hover {
        background: var(--pale-highlight-color);
      }
`;

/** The whole theme, in the order in which the browser has to apply it. */
export const citrusSunsetTheme =
  themeColors +
  pageAndProfileRules +
  chatStartRules +
  chatInputRules +
  outputSettingsRules +
  sidebarRules +
  conversationRules;
