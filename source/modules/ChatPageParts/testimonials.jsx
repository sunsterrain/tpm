import { Text } from "../components/ui/Text.jsx";
export function createTestimonials() {
  return [
    {
      quote: (
        <blockquote>
          <p>My go-to ChatGPT client.</p>
          <p>
            <Text as="span" tone="highlight">
              I have entirely switched to TypingMind
            </Text>{" "}
            {"from the normal ChatGPT client."}
          </p>
          <p>
            I find the responses are typically faster than ChatGPT, which is
            probably due to the fact that you connect your own API key.
          </p>
          <p>
            You can put chats in folders, search them, switch between all sorts
            of models... it's awesome.
          </p>
        </blockquote>
      ),
      author: {
        name: "Thomas Frank",
        username: "YouTuber (2.9M) & WatchNebula Co-founder.",
        avatar: "Thomasfrank",
      },
      size: "medium",
      gradient: "blue",
      source: "trustpilot",
      sourceLink: "https://www.trustpilot.com/reviews/65dbd13f97ad0ee49f6d78ca",
    },
    {
      quote: (
        <blockquote>
          <p>
            <Text as="span" tone="highlight">
              This is the best ChatGPT client and I tested so many!
            </Text>
          </p>
          <p>
            So much better than the OpenAI user interface. Added my gpt4 API to
            bypass the 25 message cap PLUS have a better user experience.
          </p>
        </blockquote>
      ),
      author: {
        name: "Mirel Vasile",
        username: "Co-founder Nextasee and Anticipal",
        avatar: "mirelspace",
      },
      size: "medium",
      source: "producthunt",
      sourceLink:
        "https://www.producthunt.com/products/typing-mind/reviews?review=626577",
    },
    {
      quote: (
        <blockquote>
          <p>
            TypingMind provides customizable features, themes, layout and prompt
            tuning which makes session more simpler and interactive.
          </p>
          <p>
            {"The"}{" "}
            <Text as="span" tone="highlight">
              intutuive and polished interface makes it easy to use
            </Text>{" "}
            {"and apply. This gives a prompt response and smoother experience."}
          </p>
          <p>I really recommend that.</p>
        </blockquote>
      ),
      author: {
        name: "Irshad Ahmad W.",
        username: "Master Trainer - Education Management",
        avatar: "IrshadAhmad",
      },
      size: "small",
      source: "g2",
      sourceLink:
        "https://www.g2.com/products/typingmind-typingmind/reviews/typingmind-review-10399318",
    },
    {
      quote: (
        <blockquote>
          <p>Typingmind is Life</p>
          <p>
            {"I am the early adopter of the app and"}{" "}
            <Text as="span" tone="highlight">
              I use it every day
            </Text>
            {" way more often than I use ChatGPT."}{" "}
          </p>
          <p>
            TypingMind is the first app on my bookmark bar for a reason - it's
            just that great!
          </p>
        </blockquote>
      ),
      author: {
        name: "Ian Dikhtiar",
        username: "AI Engineer at BundlyAI",
        avatar: "IanDikhtiar",
      },
      size: "small",
      gradient: "pink",
      source: "trustpilot",
      sourceLink: "https://www.trustpilot.com/reviews/65d972bc0e621a74b0b42bd0",
    },
    {
      quote: (
        <blockquote>
          <p>
            <Text as="span" tone="highlight">
              It's incredibly powerful and flexible
            </Text>
            . It's like an AI Swiss Army Knife. It allows me to centralize all
            my interactions with the different models. [...]
          </p>
          <p>
            I recommend it enthusiastically to anyone working with all the
            different LLMs and every one of them that follows my advice loves
            using it.
          </p>
        </blockquote>
      ),
      author: {
        name: "Graydon T.",
        username: "Founder - Information Technology and Services",
        avatar: "GraydonT",
      },
      size: "large",
      source: "capterra",
      sourceLink:
        "https://www.capterra.com/p/10014630/TypingMind/reviews/Capterra___6208289/",
    },
    {
      quote: (
        <blockquote>
          <p>So much better than the regular ChatGPT UI!</p>
          <p>
            <Text as="span" tone="highlight">
              TypingMind is a fantastic product, and I use it almost every day!
            </Text>
          </p>
        </blockquote>
      ),
      author: {
        name: "Andrea Bizzotto",
        username: "Code With Andrea - YouTuber (39.2K)",
        avatar: "biz84",
      },
      size: "medium",
      gradient: "blue",
      source: "trustpilot",
      sourceLink: "https://www.trustpilot.com/reviews/65dcc99973d6be511f005a04",
    },
    {
      quote: (
        <blockquote>
          <p>I bought it and love it!</p>
          <p>
            I already made boring things (like writing performance reviews) fun
            by rewriting them as one of the ”characters”.
            <p>
              <Text as="span" tone="highlight">
                Adding it to my home screen is perfect.
              </Text>
            </p>
          </p>
        </blockquote>
      ),
      author: {
        name: "Tobias Talltorp",
        username: "Rails Developer / Designer",
        avatar: "tobiastalltorp",
      },
      size: "small",
      source: "producthunt",
      sourceLink:
        "https://www.producthunt.com/products/typing-mind/reviews?review=590161",
    },
    {
      quote: (
        <blockquote>
          <p>
            What I like most is its simplicity and user-focused design that
            makes it efficent and distraction free tool for writing and note
            taking.
          </p>
          <p>
            <Text as="span" tone="highlight">
              The interface is user friendly and clean
            </Text>{" "}
            {
              "thus minimizing distractions.It is a quick response tool that makes it an outstanding. [...]"
            }
          </p>
        </blockquote>
      ),
      author: {
        name: "Tousiya N.",
        username: "Educator",
        avatar: "TousiyaN",
      },
      size: "medium",
      source: "g2",
      sourceLink:
        "https://www.g2.com/products/typingmind-typingmind/reviews/typingmind-review-10393823",
    },
    {
      quote: (
        <blockquote>
          <p>Excellent product</p>
          <p>
            <Text as="span" tone="highlight">
              Continuously updated
            </Text>
            , with search, folders, prompts, and agents to make using GPT-4 much
            easier.
          </p>
        </blockquote>
      ),
      author: {
        name: "Ranjeeth Thunga",
        username: "rkthunga",
        avatar: "rkthunga",
      },
      gradient: "pink",
      size: "small",
      source: "producthunt",
      sourceLink:
        "https://www.producthunt.com/products/typing-mind/reviews?review=660305",
    },
    {
      quote: (
        <blockquote>
          <p>
            {
              "TypingMind is a state of the art user interface for generative AI."
            }{" "}
            <Text as="span" tone="highlight">
              I have been using it every day
            </Text>{" "}
            {"since I stumbled upon it a year ago."}
          </p>
          <p>
            If you are into AI and want to bring your interaction to a
            completely new level, you should give it a try.
          </p>
        </blockquote>
      ),
      author: {
        name: "Roland Priborsky",
        username: "CEO at Nionium Inc",
        avatar: "rolandpriborsky",
      },
      size: "medium",
      source: "trustpilot",
      sourceLink: "https://www.trustpilot.com/reviews/65d98fee70481b7d7655a39d",
    },
    {
      quote: (
        <blockquote>
          <p>
            {
              "Typing Mind is a no-code interface that has many valuable features which"
            }{" "}
            <Text as="span" tone="highlight">
              I've used extensively for internal team
            </Text>{" "}
            {"members and clients [...]."}
          </p>
        </blockquote>
      ),
      author: {
        name: "Karla Congson",
        username: "CEO & CTO, Agentiiv",
        avatar: "karlacongson",
      },
      size: "large",
      source: "g2",
      sourceLink:
        "https://www.g2.com/products/typingmind-typingmind/reviews/typingmind-review-9098169",
    },
    {
      quote: (
        <blockquote>
          <p>
            <Text as="span" tone="highlight">
              TypingMind is a versatile tool
            </Text>
            , which is easy to interact and communicate. It helps in making
            initutive and interact designs. The versatility of tool helps in
            making text, image, voice. User feedback enhances my performance
            [...].
          </p>
        </blockquote>
      ),
      author: {
        name: "Tanveera G.",
        username: "General Secretary | Non-Profit Organization Management",
        avatar: "TanveeraG",
      },
      size: "medium",
      source: "g2",
      sourceLink:
        "https://www.g2.com/products/typingmind-typingmind/reviews/typingmind-review-10398775",
    },
    {
      quote: (
        <blockquote>
          <p>
            {"This tool is "}
            <Text as="span" tone="highlight">
              absolutely amazing
            </Text>
            ! Ever since I snagged it during the early bird phase, it has been
            my absolute favorite.
          </p>
          <p>
            And let me tell you, it just keeps getting better with all those
            regular updates.
          </p>
          <p>I'm totally in love with it!</p>
        </blockquote>
      ),
      author: {
        name: "Bani Risset",
        username: "Teras Digital Tech Owner - Digital Marketing Agency.",
        avatar: "BaniRisset",
      },
      size: "small",
      gradient: "blue",
      source: "producthunt",
      sourceLink:
        "https://www.producthunt.com/products/typing-mind/reviews?review=1145775",
    },
    {
      quote: (
        <blockquote>
          <p>
            <Text as="span" tone="highlight">
              10/10 would recommend to anyone
            </Text>
            .
          </p>
          <p>
            We started using TypingMind when it was giving out team licenses and
            our team uses it every day!
          </p>{" "}
          <p>
            I use it for my product management work and quite simply put I'd be
            quite disappointed if it went away.
          </p>
        </blockquote>
      ),
      author: {
        name: "Shavin Peiris",
        username: "Product Manager · CAKE, A Mad Mobile Company",
        avatar: "ShavinPeiris",
      },
      size: "small",
      source: "trustpilot",
      sourceLink: "https://www.trustpilot.com/reviews/65e37b5e109dab3df988e75d",
    },
    {
      quote: (
        <blockquote>
          <p>
            <Text as="span" tone="highlight">
              I can’t overstate how valuable TypingMind is
            </Text>{" "}
            {
              "for abstracting AI models at the API level—letting you switch seamlessly instead of locking into each model’s native interface."
            }
          </p>
          <p>
            Over the last year, I’ve jumped effortlessly between OAI’s GPT-4o to
            Anthropic’s Sonnet to now Gemini 2.0 and OAI's o1 for my workflows.
          </p>
        </blockquote>
      ),
      author: {
        name: "Wes Wagner",
        username: "Bootstrapped Entrepreneur - RarelyDecaf",
        avatar: "caffeinatedwes",
      },
      size: "medium",
      source: "twitter",
      sourceLink: "https://x.com/caffeinatedwes/status/1884683860580983006",
    },
    {
      quote: (
        <blockquote>
          <p>
            {
              "I'm extremely happy with TypingMind and have recommended it to several people."
            }{" "}
            <Text as="span" tone="highlight">
              They care about their users and deliver great support
            </Text>
            {"."}{" "}
            <Text as="span" tone="highlight">
              They ship features fast and are responsive to suggestions
            </Text>
            {"."}{" "}
            <Text as="span" tone="highlight">
              This is an essential product at our company
            </Text>{" "}
            {"[...]"}
          </p>
          <p>
            I've found it to be an affordable way to bring AI assistance to my
            team at a price that's better than ChatGPT. Better options for
            managing teams.
          </p>
        </blockquote>
      ),
      author: {
        name: "Justin A.",
        username: "Founder and CEO",
      },
      size: "large",
      source: "capterra",
      sourceLink:
        "https://www.capterra.com/p/10014630/TypingMind/reviews/Capterra___6199867/",
    },
    {
      quote: (
        <blockquote>
          <p>Very cool stuff.</p>
          <p>
            I'm not heavy AI user. And I'm using it only for GPT and tried for
            Dall-E.
          </p>
          <p>
            I like preset AI agents which make responses much more relevant.
          </p>
          <p>
            {"Also, it "}
            <Text as="span" tone="highlight">
              helps me save my costs
            </Text>{" "}
            {
              "- it's much cheaper to use OpenAI API then use GPT subscription. And TypingMind license is lifetime."
            }
          </p>
          <p>
            Recommend you if you are using GPT. I'm pretty sure it's fine for
            other AI APIs.
          </p>
        </blockquote>
      ),
      author: {
        name: "Roman Posilskyi",
        username: "RomanPosilskyi",
        avatar: "RomanPosilskyi",
      },
      size: "medium",
      source: "trustpilot",
      sourceLink: "https://www.trustpilot.com/reviews/65e4a30ad802277829aae501",
    },
    {
      quote: (
        <blockquote>
          <p>Truly impressive!</p>
          <p>
            {"With many excellent features that provide a"}{" "}
            <Text as="span" tone="highlight">
              superior user experience
            </Text>
            .
          </p>
        </blockquote>
      ),
      author: {
        name: "Pengcheng Zhang",
        username: "Co-Founder of Storys.ai | Ex Microsoft Software Engineer",
        avatar: "pengcheng_zhang",
      },
      size: "small",
      source: "producthunt",
      sourceLink:
        "https://www.producthunt.com/products/typing-mind/reviews?review=620637",
    },
    {
      quote: (
        <blockquote>
          <p>Awesome software!</p>
          <p>
            <Text as="span" tone="highlight">
              I use it every day
            </Text>
            , much better than the native ChatGPT interface.
          </p>
        </blockquote>
      ),
      author: {
        name: "Tibo",
        username: "Founder of Tweet Hunter and Taplio",
        avatar: "tibo",
      },
      size: "medium",
      gradient: "orange",
      source: "trustpilot",
      sourceLink: "https://www.trustpilot.com/reviews/65d9c0e0bf871a5c42458343",
    },
    {
      quote: (
        <blockquote>
          <p>
            {"I am "}
            <Text as="span" tone="highlight">
              very satisfied!
            </Text>
          </p>
          <p>It makes the chatgpt interface very functional.</p>
        </blockquote>
      ),
      author: {
        name: "Mertcan GÖKGÖZ",
        username: "DevOps Engineer - Linux Hacısı",
        avatar: "mertcangokgoz",
      },
      size: "small",
      source: "producthunt",
      sourceLink:
        "https://www.producthunt.com/products/typing-mind/reviews?review=625846",
    },
    {
      quote: (
        <blockquote>
          <p>A terrific app!</p>
          <p>I discovered TypingMind on Setapp and am really impressed.</p>
          <p>
            {"It makes using ChatGPT so much more"}{" "}
            <Text as="span" tone="highlight">
              user-friendly and flexible
            </Text>
            . Thank you for a terrific app.
          </p>
        </blockquote>
      ),
      author: {
        name: "Gus Silber",
        username: "Journalist / Author / Scriptwriter",
        avatar: "gussilber",
      },
      size: "small",
      source: "producthunt",
      sourceLink:
        "https://www.producthunt.com/products/typing-mind/reviews?review=645742",
    },
    {
      quote: (
        <blockquote>
          <p>
            <Text as="span" tone="highlight">
              The support and communications has been excellent. They routinely
              update software and release updated models.
            </Text>
          </p>
          <p>
            I like that I don't have to maintain monthly subscriptions with
            multiple services like ChatGPT, Anthropic, and Google. Instead, I
            can just access various models using my APIs. I can also set up
            folders to organize my chats. And there is a mechanism where I can
            save my prompts or use a community one.
          </p>
        </blockquote>
      ),
      author: {
        name: "Anne H.",
        username: "Web Publisher",
      },
      size: "medium",
      source: "capterra",
      sourceLink:
        "https://www.capterra.com/p/10014630/TypingMind/reviews/Capterra___6309310/",
    },
    {
      quote: (
        <blockquote>
          <p>
            <Text as="span" tone="highlight">
              Just terrific!
            </Text>
          </p>
          <p>
            There's integration with Codepen, Google Search and others. Some of
            the features include:
          </p>
          <ul>
            <li>- No repetitive login</li>
            <li>- Chat folders, search, export</li>
            <li>- Prompt library</li>
            <li>{"- Pro features & Integrations"}</li>
            <li>- Run locally on browser</li>
            <li>- Use your own API key</li>
            <li>- No monthly fees</li>
            <li>- Tone Changer etc...</li>
          </ul>
        </blockquote>
      ),
      author: {
        name: "Lawrence Ip",
        username: "Founder & Leadership at Lawrence Ip",
        avatar: "nodepunk",
      },
      size: "large",
      source: "producthunt",
      sourceLink:
        "https://www.producthunt.com/products/typing-mind/reviews?review=604704",
    },
    {
      quote: (
        <blockquote>
          <p>
            <Text as="span" tone="highlight">
              Outstanding front-end for chat-based AI systems
            </Text>
          </p>
          <p>
            {
              "I've been a user and evangelist from very early on. TypingMind's features, implementation,"
            }{" "}
            <Text as="span" tone="highlight">
              speed of development
            </Text>
            , attention to the community, etc. is top notch.
          </p>
          <p>
            {
              "Reasons for Switching from ChatGPT to TypingMind: TypingMind allows you to access various provider models (e.g. OpenAI's gpt-4-turbo or Anthropic's Claude 3 Opus) directly via API. This can"
            }{" "}
            <Text as="span" tone="highlight">
              save you money
            </Text>
            {
              " but also gives more features and a consistent interface across all supported platforms."
            }
          </p>
        </blockquote>
      ),
      author: {
        name: "Dan O.",
        username: "Instructor - Education Management",
      },
      size: "large",
      gradient: "orange",
      source: "capterra",
      sourceLink:
        "https://www.capterra.com/p/10014630/TypingMind/reviews/Capterra___6203514/",
    },
    {
      quote: (
        <blockquote>
          <p>Absolutely loved the search chat feature!</p>
          <p>
            It allows you to quickly find specific conversations within the chat
            history
          </p>
          <p>
            No more scrolling endlessly to find that one important message or
            piece of information.
          </p>
          <p>
            {"The chat search feature"}{" "}
            <Text as="span" tone="highlight">
              saves valuable time and enhances productivity
            </Text>
            .
          </p>
        </blockquote>
      ),
      author: {
        name: "Max Yampolsky",
        username: "Founder of One Click Labs",
        avatar: "yampolsky",
      },
      size: "medium",
      source: "producthunt",
      sourceLink:
        "https://www.producthunt.com/products/typing-mind/reviews?review=621532",
    },
    {
      quote: (
        <blockquote>
          <p>
            {"Grab it for your"}{" "}
            <Text as="span" tone="highlight">
              productivity boost!
            </Text>
          </p>
          <p>Get rid typing word by word of ChatGPT, clean UI.</p>
          <p>It just does what it say, grab it for your productivity boost.</p>
        </blockquote>
      ),
      author: {
        name: "Sean P.",
        username: "Creator of Purrfect AI",
        avatar: "seanp_ai",
      },
      size: "small",
      source: "producthunt",
      gradient: "green",
      sourceLink:
        "https://www.producthunt.com/products/typing-mind/reviews?review=587723",
    },
    {
      quote: (
        <blockquote>
          <p>
            <Text as="span" tone="highlight">
              Wow!! Very clean and sleek UI!
            </Text>
          </p>
          <p>
            Myself a software engineer working primarily on the frontend side,
            I'm already a fan of TypingMind's side bar.
          </p>
        </blockquote>
      ),
      author: {
        name: "Adwaith",
        username: "Software Engineer",
        avatar: "adwaithks",
      },
      size: "small",
      source: "producthunt",
      sourceLink:
        "https://www.producthunt.com/products/typing-mind/reviews?review=615401",
    },
    {
      quote: (
        <blockquote>
          <p>I love this app!</p>
          <p>{" I use it all the type, I'm glad I found it"}</p>
          <p>
            {
              "I was lucky to get API access to GPT-4 early on and the author of this app had it updated right away to add support and is"
            }{" "}
            <Text as="span" tone="highlight">
              always adding amazing updates
            </Text>{" "}
            {"to it."}
          </p>
          <p>So worth it.</p>
        </blockquote>
      ),
      author: {
        name: "evn fied",
        username: "E-commerce store owner",
      },
      size: "medium",
      source: "producthunt",
      sourceLink:
        "https://www.producthunt.com/products/typing-mind/reviews?review=600814",
    },
    {
      quote: (
        <blockquote>
          <p>
            {"It's been very"}{" "}
            <Text as="span" tone="highlight">
              cost effective to pay by token
            </Text>{" "}
            {"rather than a monthly subscription fee for the different models."}
          </p>
          <p>
            <Text as="span" tone="highlight">
              I use TypingMind every single day
            </Text>{" "}
            {
              "to interact with a variety of different models, e.g. GPT-4-Turbo, Claud3 Opus and Gemini. It's very easy to set up."
            }
          </p>
          <p>
            The interface is clean and intuitive and the cloud sync is great for
            working across multiple computers. The developer is very responsive
            and quickly integrates new features as they come out.
          </p>
        </blockquote>
      ),
      author: {
        name: "Niels P.",
        username: "Artist | Entertainment",
      },
      size: "large",
      source: "capterra",
      sourceLink:
        "https://www.capterra.com/p/10014630/TypingMind/reviews/Capterra___6245483/",
    },
    {
      quote: (
        <blockquote>
          <p>
            TypingMind consolidates most of the popular language models into one
            interface, runs locally if you want it to, and obfuscates the need
            for monthly subscriptions and their limitations.
          </p>
          <p>
            {
              "Using API keys for each of the language models initially allowed me access to models that, for example, OpenAI did not allow without a subscription, and importantly, does so without coding."
            }{" "}
            <Text as="span" tone="highlight">
              Constant updates from the developer
            </Text>{" "}
            {"is a big plus too."}
          </p>
        </blockquote>
      ),
      author: {
        name: "Ted H.",
        username: "Director | Entertainment",
      },
      size: "medium",
      source: "capterra",
      sourceLink:
        "https://www.capterra.com/p/10014630/TypingMind/reviews/Capterra___6204230/",
    },
    {
      quote: (
        <blockquote>
          <b>This tool is F ing amazing!</b>
          <p>
            {
              "Been using it for ages and it is my go to tool to manage my agency and everything I do."
            }{" "}
            <Text as="span" tone="highlight">
              The best and most comprehensive LLM management tool on the market
            </Text>
            .
          </p>
          <p>
            {"Dope features, crazy integrations,"}{" "}
            <Text as="span" tone="highlight">
              constantly updated with new features
            </Text>
            .
          </p>
          <p>Not using it? You are NGMI clearly...</p>
        </blockquote>
      ),
      author: {
        name: "Dorian Menard",
        username: "AU • 30 reviews",
        avatar: "DorianMenard",
      },
      size: "large",
      source: "trustpilot",
      sourceLink: "https://www.trustpilot.com/reviews/6868c7bee15199f46c083d08",
    },
    {
      quote: (
        <blockquote>
          <b>
            <Text as="span" tone="highlight">
              Powerful, convenient and easy to use LLM interface
            </Text>
          </b>
          <p>
            {
              "Typing Mind is easy to use and brings together a powerful feature set, enabling you to leverage multiple different LLMs (via there APIs) all in one place. The ability to save prompts is a real time saver for repetitive tasks. The knowledge base is a real gem, enabling you to create a broad, persistent context for your chats. I am loving the experience and appreciate the"
            }{" "}
            <Text as="span" tone="highlight">
              new features that are constantly being rolled out.
            </Text>{" "}
            {
              "What's more, I am still just scratching the surface of what Typing Mind can do."
            }
          </p>
        </blockquote>
      ),
      author: {
        name: "John",
        username: "IN • 1 review",
      },
      size: "large",
      source: "trustpilot",
      sourceLink: "https://www.trustpilot.com/reviews/68caad1c7d5f58316d0a330b",
    },
    {
      quote: (
        <blockquote>
          <b>
            <Text as="span" tone="highlight">
              Best multi-LLM tool on the market
            </Text>
          </b>
          <p>
            {
              "Migrated from ChatGPT Teams, to TeamAI before discovering TypingMind. It's lightyears above those options."
            }{" "}
            <Text as="span" tone="highlight">
              I highly recommend it
            </Text>
            .
          </p>
        </blockquote>
      ),
      author: {
        name: "Matt D",
        username: "US • 1 review",
      },
      size: "medium",
      source: "trustpilot",
      sourceLink: "https://www.trustpilot.com/reviews/68c761ac3442ce9cfefc2bdc",
    },
    {
      quote: (
        <blockquote>
          <b>Typing Mind has always kept at the...</b>
          <p>
            {
              "Typing Mind has always kept at the forefront of helping my business use AI."
            }{" "}
            <Text as="span" tone="highlight">
              I love that the payment is one off
            </Text>
            .
          </p>
        </blockquote>
      ),
      author: {
        name: "Leslie Gilmour",
        username: "GB • 2 reviews",
        avatar: "LeslieGilmour",
      },
      size: "small",
      source: "trustpilot",
      sourceLink: "https://www.trustpilot.com/reviews/68c01f21d67ec3921a3a4d5f",
    },
    {
      quote: (
        <blockquote>
          <p>If you pay for multiple LLM subscriptions you need Typing Mind</p>
          <p>
            {
              "What makes this app so great is not only does it possibly get updated and things added but the fact that"
            }{" "}
            <Text as="span" tone="highlight">
              I can use all the large language models and just pay API prices
            </Text>
            . My usage is huge but it cost me 10 or $15 a month tops to do what
            would cost me a minimum of $60 a month if I had subscriptions to
            ChatGPT, Claude and Gemini. I can't see any downside to using typing
            mind. I can't see why anyone would pay for multiple subscriptions.
          </p>
        </blockquote>
      ),
      author: {
        name: "Thom Alascio-Palermo Rhodes",
        username: "US • 2 reviews",
      },
      size: "large",
      source: "trustpilot",
      sourceLink: "https://www.trustpilot.com/reviews/68be0666382ebd7b1f130e9e",
    },
    {
      quote: (
        <blockquote>
          <p>
            <Text as="span" tone="highlight">
              I've been a TypingMind customer ever since it originally launched
            </Text>
            , [...] The product you see today. A lot of the features Tony built
            into this app is pretty much all the things these bigger companies
            like OpenAI and Anthropic built into Claude and ChatGPT. [...]
          </p>
        </blockquote>
      ),
      author: {
        name: "Kevin Raposo",
        username: "US • 6 reviews",
        avatar: "KevinRaposo",
      },
      size: "large",
      source: "trustpilot",
      sourceLink: "https://www.trustpilot.com/reviews/6896d2407e290a322540281f",
    },
    {
      quote: (
        <blockquote>
          <p>
            <Text as="span" tone="highlight">
              Remarkably capable and flexible
            </Text>{" "}
            {
              "system of agents, prompts, context and tools that is still approachable and useable without having to get too deep in technical details."
            }
          </p>
        </blockquote>
      ),
      author: {
        name: "Jeremy Dawes",
        username: "AU • 3 reviews",
        avatar: "JeremyDawes",
      },
      size: "medium",
      source: "trustpilot",
      sourceLink: "https://www.trustpilot.com/reviews/6881600c3c6ce55d3f545537",
    },
    {
      quote: (
        <blockquote>
          <p>
            <Text as="span" tone="highlight">
              Typing Mind is awesome
            </Text>
            . Thanks to Tyler Fisk and Sara Davison for recommending. When the
            best in the business recommend it you don't ask. You just do it.
          </p>
        </blockquote>
      ),
      author: {
        name: "Joseph Gardener",
        username: "US • 2 reviews",
      },
      size: "small",
      source: "trustpilot",
      sourceLink: "https://www.trustpilot.com/reviews/68881a296ea740aa54a19df2",
    },
    {
      quote: (
        <blockquote>
          <p>
            {
              "Really nice chat UI! Over the years, there were so many new features so"
            }{" "}
            <Text as="span" tone="highlight">
              TypingMind is always up to date with the latest and greatest stuff
              in the AI sphere
            </Text>
            . For example, lately MCP support has been added and it's flawless
            and awesome!
          </p>
          <p>
            Also, I love how easy it is to add custom LLM providers to test out
            unknown providers.
          </p>
        </blockquote>
      ),
      author: {
        name: "Kersten Behrens",
        username: "DE • 1 review",
      },
      size: "medium",
      source: "trustpilot",
      sourceLink: "https://www.trustpilot.com/reviews/68613abe086b822a1750aa54",
    },
    {
      quote: (
        <blockquote>
          <p>Best software that I use every hour</p>
          <p>
            {
              "Typingmind is what made my AI Journey the best; why, you may ask. All the other software is constantly changing and not part of the workflow. You need always to open a webpage to get and use it - that doesn't add up. With Typing Mind as a PWA, it's always available—on mobile, desktop apps, and the web. The good part is that"
            }{" "}
            <Text as="span" tone="highlight">
              every workflow is just there with the proper UX
            </Text>{" "}
            {"and the ability to work with multiple LLMS, outputs, and agents."}
          </p>
        </blockquote>
      ),
      author: {
        name: "B Sista",
        username: "US • 1 review",
      },
      size: "large",
      source: "trustpilot",
      sourceLink: "https://www.trustpilot.com/reviews/684793cc955d520ada7d77c3",
    },
    {
      quote: (
        <blockquote>
          <p>An impeccable AI tool!</p>
          <p>
            {"TypingMind is the most useful and"}{" "}
            <Text as="span" tone="highlight">
              my goto AI tool
            </Text>
            {
              " because it is so user- friendly and provides access to all AI Large Language Models (LLMs) under a single interface. It is constantly being updated, enhanced, and refined to upgrade the user experience of the software and whenever newer LLMs are being rolled out. I can't recommend this fantastic AI software enough! Keep up the great work!"
            }
          </p>
        </blockquote>
      ),
      author: {
        name: "KC",
        username: "MY • 18 reviews",
        avatar: "KC",
      },
      size: "large",
      source: "trustpilot",
      sourceLink: "https://www.trustpilot.com/reviews/6844322be7c34c5cb9010974",
    },
  ];
}
