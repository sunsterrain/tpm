export const frequentlyAskedQuestions = [
  {
    question: "Is this app free?",
    questionMsg: {
      id: "Is this app free?",
    },
    answer:
      "TypingMind.com is free to use with some basic features. You will need to have a working OpenAI API Key in order to use the app. When you use the OpenAI API Key, you pay directly to OpenAI for the amount of credits/tokens you use. TypingMind.com has premium features that can be unlocked with a one-time purchase.",
    answerMsg: {
      id: "TypingMind.com is free to use with some basic features. You will need to have a working OpenAI API Key in order to use the app. When you use the OpenAI API Key, you pay directly to OpenAI for the amount of credits/tokens you use. TypingMind.com has premium features that can be unlocked with a one-time purchase.",
    },
  },
  {
    question: "Is the License Key one-time purchase? Do I need to renew it?",
    questionMsg: {
      id: "Is the License Key one-time purchase? Do I need to renew it?",
    },
    answer:
      "Yes, license key is one-time purchase and valid forever. It is not a subscription and you don't need to renew it. You will also be provided with an offline static web app (self-host) after you purchase so you can self-host and use the app anytime anywhere you want. Enjoy!",
    answerMsg: {
      id: "Yes, license key is one-time purchase and valid forever. It is not a subscription and you don't need to renew it. You will also be provided with an offline static web app (self-host) after you purchase so you can self-host and use the app anytime anywhere you want. Enjoy!",
    },
  },
  {
    question: "Where can I get an OpenAI API Key?",
    questionMsg: {
      id: "Where can I get an OpenAI API Key?",
    },
    answer: "You can signup directly with OpenAI at https://platform.openai.com/signup",
    answerMsg: {
      id: "You can signup directly with OpenAI at https://platform.openai.com/signup",
    },
  },
  {
    question: "Do I need to pay for ChatGPT Plus ($20/month) to use TypingMind.com?",
    questionMsg: {
      id: "Do I need to pay for ChatGPT Plus ($20/month) to use TypingMind.com?",
    },
    answer:
      "No! A ChatGPT Plus subscription is not needed. You just need to have an OpenAI's API Key. You can see more info on how to get one here: https://openai.com/blog/openai-api",
    answerMsg: {
      id: "No! A ChatGPT Plus subscription is not needed. You just need to have an OpenAI's API Key. You can see more info on how to get one here: https://openai.com/blog/openai-api",
    },
  },
  {
    question: "Do I need to pay for OpenAI for a ChatGPT API Key?",
    questionMsg: {
      id: "Do I need to pay for OpenAI for a ChatGPT API Key?",
    },
    answer:
      "Yes. You need to have an OpenAI account and a valid API key to use ChatGPT. We don't sell API keys.",
    answerMsg: {
      id: "Yes. You need to have an OpenAI account and a valid API key to use ChatGPT. We don't sell API keys.",
    },
  },
  {
    question: "How does this app work?",
    questionMsg: {
      id: "How does this app work?",
    },
    answer:
      "This is a static web app, it doesn't have any backend server. When you enter your API key, it will be stored locally and securely on your browser. All API requests are sent directly from your browser to OpenAI server to interact with ChatGPT. Think of this as a HTTP client for your ChatGPT API with a lot of convenience features.",
    answerMsg: {
      id: "This is a static web app, it doesn't have any backend server. When you enter your API key, it will be stored locally and securely on your browser. All API requests are sent directly from your browser to OpenAI server to interact with ChatGPT. Think of this as a HTTP client for your ChatGPT API with a lot of convenience features.",
    },
  },
  {
    question: "How is the API key handled?",
    questionMsg: {
      id: "How is the API key handled?",
    },
    answer:
      "Your API is safe and stored locally on your device. This is a static app, which means that it doesn't have a backend. All the data is stored in your browser's local storage. Requests to Open AI's API is sent directly from your current browser (check the Network tab in your console if you want to see it).",
    answerMsg: {
      id: "Your API is safe and stored locally on your device. This is a static app, which means that it doesn't have a backend. All the data is stored in your browser's local storage. Requests to Open AI's API is sent directly from your current browser (check the Network tab in your console if you want to see it).",
    },
  },
  {
    question: "Is it ok to give my OpenAI API Key to TypingMind? Does OpenAI allow this use case?",
    questionMsg: {
      id: "Is it ok to give my OpenAI API Key to TypingMind? Does OpenAI allow this use case?",
    },
    answer:
      "Yes. TypingMind only stores your API Key locally and never sends your API Key anywhere. OpenAI allows use cases where the API key is stored locally in the user's device. You can see this official response from OpenAI's staff here: https://community.openai.com/t/openais-bring-your-own-key-policy/14538/4",
    answerMsg: {
      id: "Yes. TypingMind only stores your API Key locally and never sends your API Key anywhere. OpenAI allows use cases where the API key is stored locally in the user's device. You can see this official response from OpenAI's staff here: https://community.openai.com/t/openais-bring-your-own-key-policy/14538/4",
    },
  },
  {
    question: "Is my API Key encrypted in local storage?",
    questionMsg: {
      id: "Is my API Key encrypted in local storage?",
    },
    answer:
      'TypingMind offers additional encryption for your API Key. You can enable encryption with a password by clicking the "OpenAI API Key" button in the sidebar and selecting "Encrypt API key...". Your API Key will be encrypted using the AES algorithm provided by the open-source CryptoJS library (https://github.com/brix/crypto-js). TypingMind only provides an encryption feature for your API key. Chat messages, prompts, AI agents, and other elements are stored using the standard local storage of your browser, which may or may not include encryption, depending on your browser. The encryption process are done entirely locally on your device, there is no backend server. If you use TypingMind on multiple devices, you will need to encrypt your API key on all of them, you can also set different passwords on different devices.',
    answerMsg: {
      id: 'TypingMind offers additional encryption for your API Key. You can enable encryption with a password by clicking the "OpenAI API Key" button in the sidebar and selecting "Encrypt API key...". Your API Key will be encrypted using the AES algorithm provided by the open-source CryptoJS library (https://github.com/brix/crypto-js). TypingMind only provides an encryption feature for your API key. Chat messages, prompts, AI agents, and other elements are stored using the standard local storage of your browser, which may or may not include encryption, depending on your browser. The encryption process are done entirely locally on your device, there is no backend server. If you use TypingMind on multiple devices, you will need to encrypt your API key on all of them, you can also set different passwords on different devices.',
    },
  },
  {
    question: "What's the difference between ChatGPT Plus and ChatGPT API via TypingMind?",
    questionMsg: {
      id: "What's the difference between ChatGPT Plus and ChatGPT API via TypingMind?",
    },
    answer:
      "Under the hood, ChatGPT Plus and ChatGPT API offer the same model and the same quality. You can view this on their official announcement here: https://platform.openai.com/docs/guides/chat. The initial system instruction can be a little bit different, which can be configured to make the AI output different messages from time to time.",
    answerMsg: {
      id: "Under the hood, ChatGPT Plus and ChatGPT API offer the same model and the same quality. You can view this on their official announcement here: https://platform.openai.com/docs/guides/chat. The initial system instruction can be a little bit different, which can be configured to make the AI output different messages from time to time.",
    },
  },
  {
    question: "I have ChatGPT Plus, will it cost me more to use ChatGPT API via TypingMind?",
    questionMsg: {
      id: "I have ChatGPT Plus, will it cost me more to use ChatGPT API via TypingMind?",
    },
    answer:
      "The ChatGPT API costs soooooo little you won't even notice it. Typical chat conversation is about 1000 characters, which costs ~$0.001. That's less than a cent. You can have thousands of chats and it will only costs you like $1. See official pricing here: https://openai.com/pricing#language-models",
    answerMsg: {
      id: "The ChatGPT API costs soooooo little you won't even notice it. Typical chat conversation is about 1000 characters, which costs ~$0.001. That's less than a cent. You can have thousands of chats and it will only costs you like $1. See official pricing here: https://openai.com/pricing#language-models",
    },
  },
  {
    question: "How many chats can I have?",
    questionMsg: {
      id: "How many chats can I have?",
    },
    answer:
      "You can have as many chats as you want as long as your device still has available disk space. All of your data is stored locally on your device by default. Typically, you can save thousands of chat conversations without problems, but that's not guaranteed. When the device storage runs out, you will need to delete old chats to save the new ones.",
    answerMsg: {
      id: "You can have as many chats as you want as long as your device still has available disk space. All of your data is stored locally on your device by default. Typically, you can save thousands of chat conversations without problems, but that's not guaranteed. When the device storage runs out, you will need to delete old chats to save the new ones.",
    },
  },
  {
    question: "How can I sync my chat conversations across devices?",
    questionMsg: {
      id: "How can I sync my chat conversations across devices?",
    },
    answer:
      "You can export the chats and import it on another device. You can also enable TypingMind Cloud for seamless syncing across devices. You can enable it by clicking the cloud icon at the bottom of the sidebar.",
    answerMsg: {
      id: "You can export the chats and import it on another device. You can also enable TypingMind Cloud for seamless syncing across devices. You can enable it by clicking the cloud icon at the bottom of the sidebar.",
    },
  },
  {
    question: "Is TypingMind Cloud included when I buy a license?",
    questionMsg: {
      id: "Is TypingMind Cloud included when I buy a license?",
    },
    answer:
      "No. TypingMind Cloud account is a separate, opt-in only cloud storage service provided by TypingMind, it comes with some free storage limit and options to pay for upgrades. TypingMind Cloud is not required to use the app, and buying a license does not give you a TypingMind Cloud account for free.",
    answerMsg: {
      id: "No. TypingMind Cloud account is a separate, opt-in only cloud storage service provided by TypingMind, it comes with some free storage limit and options to pay for upgrades. TypingMind Cloud is not required to use the app, and buying a license does not give you a TypingMind Cloud account for free.",
    },
  },
  {
    question:
      "Why does sometimes TypingMind responds differently than the default OpenAI's ChatGPT event with the same prompt?",
    questionMsg: {
      id: "Why does sometimes TypingMind responds differently than the default OpenAI's ChatGPT event with the same prompt?",
    },
    answer:
      "TypingMind uses the same underlying model as OpenAI's default chat app. For the same prompt, it can produce different responses each time. The default chat app by OpenAI may also have some initial prompt settings that are different from TypingMind. If you don't get the response you expects, try \"Re-generate Response\" or tweaking the prompt.",
    answerMsg: {
      id: "TypingMind uses the same underlying model as OpenAI's default chat app. For the same prompt, it can produce different responses each time. The default chat app by OpenAI may also have some initial prompt settings that are different from TypingMind. If you don't get the response you expects, try \"Re-generate Response\" or tweaking the prompt.",
    },
  },
  {
    question: "Can I self-host it?",
    questionMsg: {
      id: "Can I self-host it?",
    },
    answer:
      "Yes. After you make a purchase, go to https://www.typingmind.com/self-host-guide to download the static web app and the instruction how to deploy it on your own server. Note that you will only receive the compiled code of the app, the full source code is not available because the app is not open-source. You can deploy the app anywhere without having to update any code or settings.",
    answerMsg: {
      id: "Yes. After you make a purchase, go to https://www.typingmind.com/self-host-guide to download the static web app and the instruction how to deploy it on your own server. Note that you will only receive the compiled code of the app, the full source code is not available because the app is not open-source. You can deploy the app anywhere without having to update any code or settings.",
    },
  },
  {
    question: "Do I have access to the full source code if I want to self-host?",
    questionMsg: {
      id: "Do I have access to the full source code if I want to self-host?",
    },
    answer:
      "No. The license key only grants you the permission to use and deploy the app on your own server. You do not have permissions to modify or redistribute the code. The full source code is not available for sale as the app is not open-source. You will only receive the compiled code of the app, you can deploy the app anywhere without having to update any code or settings.",
    answerMsg: {
      id: "No. The license key only grants you the permission to use and deploy the app on your own server. You do not have permissions to modify or redistribute the code. The full source code is not available for sale as the app is not open-source. You will only receive the compiled code of the app, you can deploy the app anywhere without having to update any code or settings.",
    },
  },
  {
    question: "What can I customize in the self-host version?",
    questionMsg: {
      id: "What can I customize in the self-host version?",
    },
    answer:
      "The static self-host version does not offer any customizations. Check out https://custom.typingmind.com for a custom version of TypingMind that will allow you to customize almost everything.",
    answerMsg: {
      id: "The static self-host version does not offer any customizations. Check out https://custom.typingmind.com for a custom version of TypingMind that will allow you to customize almost everything.",
    },
  },
  {
    question: "Is there a MacOS/Windows/Linux app?",
    questionMsg: {
      id: "Is there a MacOS/Windows/Linux app?",
    },
    answer:
      "TypingMind is a PWA compatible web app, so you can install it to your device and it will work like a native app. Click the menu of your browser → Install on Home screen.",
    answerMsg: {
      id: "TypingMind is a PWA compatible web app, so you can install it to your device and it will work like a native app. Click the menu of your browser → Install on Home screen.",
    },
  },
  {
    question: "Is there an Android/iOS/iPad app?",
    questionMsg: {
      id: "Is there an Android/iOS/iPad app?",
    },
    answer: "No, but you can add typingmind.com to your home screen. It works exaclty like an app!",
    answerMsg: {
      id: "No, but you can add typingmind.com to your home screen. It works exaclty like an app!",
    },
  },
  {
    question: "License Key vs. API Key",
    questionMsg: {
      id: "License Key vs. API Key",
    },
    answer:
      "License Key is used to activate the premium features of TypingMind.com. API Key refers to OpenAI ChatGPT API Key, and is used to connect to OpenAI's API to interact with ChatGPT. You need an API Key to use the app. The License Key is only needed if you want to use the premium features.",
    answerMsg: {
      id: "License Key is used to activate the premium features of TypingMind.com. API Key refers to OpenAI ChatGPT API Key, and is used to connect to OpenAI's API to interact with ChatGPT. You need an API Key to use the app. The License Key is only needed if you want to use the premium features.",
    },
  },
  {
    question: "What are the premium features?",
    questionMsg: {
      id: "What are the premium features?",
    },
    answer:
      "The premium features include: Chat Search History, Access Prompt Library, Integrations, etc. Check the pricing page for the latest details of all the premium features.",
    answerMsg: {
      id: "The premium features include: Chat Search History, Access Prompt Library, Integrations, etc. Check the pricing page for the latest details of all the premium features.",
    },
  },
  {
    question: "Is there an expiration date for the License Key?",
    questionMsg: {
      id: "Is there an expiration date for the License Key?",
    },
    answer: "The license key is valid forever.",
    answerMsg: {
      id: "The license key is valid forever.",
    },
  },
  {
    question: "Can I receive new updates after I buy a license key?",
    questionMsg: {
      id: "Can I receive new updates after I buy a license key?",
    },
    answer:
      "Depends on the license key you buy. The Premium License Key is valid forever and includes all updates forever.",
    answerMsg: {
      id: "Depends on the license key you buy. The Premium License Key is valid forever and includes all updates forever.",
    },
  },
  {
    question: "What are the limitations of the free plans.",
    questionMsg: {
      id: "What are the limitations of the free plans.",
    },
    answer:
      "In the free plan, chat history will not be saved. You will be present with a popup every few minutes. Some other features may also be limited.",
    answerMsg: {
      id: "In the free plan, chat history will not be saved. You will be present with a popup every few minutes. Some other features may also be limited.",
    },
  },
  {
    question: "How many devices/users can I use the License Key on?",
    questionMsg: {
      id: "How many devices/users can I use the License Key on?",
    },
    answer:
      'Each license key can be used on 5 devices which is typically enough for 1 user. If you need to use it on for more devices, you can buy a new license keys or add more devices to your existing license key. "Device" is counted based on the number of places where the license key is entered and the chat history is saved for continuous use. For example, if you use the app on Chrome browser on your laptop and also on your phone, that will be 2 devices. Note that the license key and chat history is saved locally per browser, so if you use the app on Chrome and also on Firefox, you will need to enter the license key 2 times, have 2 separate chat histories, and that counts as 2 devices. If you need to use the license key on a new device but have reached the device limit, you can unlink the previous devices first using the License Manager (this is done online, access to the previous devices not needed). This device limit is put in place to avoid license key abuse and pirate.',
    answerMsg: {
      id: 'Each license key can be used on 5 devices which is typically enough for 1 user. If you need to use it on for more devices, you can buy a new license keys or add more devices to your existing license key. "Device" is counted based on the number of places where the license key is entered and the chat history is saved for continuous use. For example, if you use the app on Chrome browser on your laptop and also on your phone, that will be 2 devices. Note that the license key and chat history is saved locally per browser, so if you use the app on Chrome and also on Firefox, you will need to enter the license key 2 times, have 2 separate chat histories, and that counts as 2 devices. If you need to use the license key on a new device but have reached the device limit, you can unlink the previous devices first using the License Manager (this is done online, access to the previous devices not needed). This device limit is put in place to avoid license key abuse and pirate.',
    },
  },
  {
    question: "How do I remove a device from my license? How to access the License Manager?",
    questionMsg: {
      id: "How do I remove a device from my license? How to access the License Manager?",
    },
    answer:
      "At the moment, inactive devices will be revoked automatically after a short time, you don't need anything. In the future versions, you can access the License Manager from the app and manage your devices there.",
    answerMsg: {
      id: "At the moment, inactive devices will be revoked automatically after a short time, you don't need anything. In the future versions, you can access the License Manager from the app and manage your devices there.",
    },
  },
  {
    question: "I have purchased but forget my license key, how can I get it back?",
    questionMsg: {
      id: "I have purchased but forget my license key, how can I get it back?",
    },
    answer:
      "Sign in to the License Manager at https://www.typingmind.com/license-manager with the email you bought it with, and we'll email you your key.",
    answerMsg: {
      id: "Sign in to the License Manager at https://www.typingmind.com/license-manager with the email you bought it with, and we'll email you your key.",
    },
  },
  {
    question: "How to use the Team License (Bulk License) Key? How to add new users?",
    questionMsg: {
      id: "How to use the Team License (Bulk License) Key? How to add new users?",
    },
    answer:
      "The Bulk License gives you a License Key that can be shared and used among your team members. Simply share your license key with your team members and they can use it on their devices.",
    answerMsg: {
      id: "The Bulk License gives you a License Key that can be shared and used among your team members. Simply share your license key with your team members and they can use it on their devices.",
    },
  },
  {
    question: "How do I manage the devices that linked to my license key?",
    questionMsg: {
      id: "How do I manage the devices that linked to my license key?",
    },
    answer:
      "There is no need to manage your devices manually. Our license system works automatically. Inactive devices will be revoked automatically after a short time. We detect unauthorized uses and ask to verify with your purchase email when necessary.",
    answerMsg: {
      id: "There is no need to manage your devices manually. Our license system works automatically. Inactive devices will be revoked automatically after a short time. We detect unauthorized uses and ask to verify with your purchase email when necessary.",
    },
  },
  {
    question: "Can I get a refund?",
    questionMsg: {
      id: "Can I get a refund?",
    },
    answer:
      "Yes. We offer a 14-day money-back guarantee. If you're not satisfied, let us know within 14 days and we'll give you a full refund. Request a refund at www.typingmind.com/refund",
    answerMsg: {
      id: "Yes. We offer a 14-day money-back guarantee. If you're not satisfied, let us know within 14 days and we'll give you a full refund. Request a refund at www.typingmind.com/refund",
    },
  },
  {
    question:
      "How can the business survive if this is a lifetime deal? Will I stop getting new updates and will the company abandon the product?",
    questionMsg: {
      id: "How can the business survive if this is a lifetime deal? Will I stop getting new updates and will the company abandon the product?",
    },
    answer:
      "We have a subscription pricing plan for the Team version (at https://custom.typingmind.com), which brings us recurring revenue to support the business. We have been on the market for more than 2 years and we are here for the long run. We have pushed out more than 100 new updates over the past 12 months and will continue to improve the product and provide support indefinitely.",
    answerMsg: {
      id: "We have a subscription pricing plan for the Team version (at https://custom.typingmind.com), which brings us recurring revenue to support the business. We have been on the market for more than 2 years and we are here for the long run. We have pushed out more than 100 new updates over the past 12 months and will continue to improve the product and provide support indefinitely.",
    },
  },
];
