/* =====================================================================
   content.js: EVERYTHING visitors read, plus the Spotify playlist.
   Edit the words in here and refresh. No other file needs to change.

   - {n}, {m}, {name}, {total} are filled in by the site. Keep them.
   - The wording below is a casual DRAFT. Overwrite it with your own.
   - Result text below is still a PLACEHOLDER: replace it with your own.
     Each quiz answer is [text, resultId], where
     resultId is 1 to 8 and matches the result's id. Scoring itself
     lives in index.html (score()) and is not touched here.
   ===================================================================== */
window.SITE = {

  /* ---- Spotify -------------------------------------------------------
     To swap the playlist, change `url` to any open.spotify.com playlist,
     album or track link. Size and position are CSS variables
     (--dock-w, --dock-h, --dock-right, --dock-bottom...) at the top of
     index.html, so you never edit dimensions here. */
  spotify: {
    url: 'https://open.spotify.com/playlist/4N7a411784XZL8g6S3j4hY',
    apiSrc: 'https://open.spotify.com/embed/iframe-api/v1'
  },

  /* ---- Words ---------------------------------------------------------- */
  copy: {
    meta: { title: '2026 wrap-up: which one are you?' },

    welcome: {
      kicker: '2026 wrap-up',
      title: '2026',
      sub: 'So, how did that go?',
      lead: 'Answer a few questions and find out which version of you showed up this year.',
      start: 'Okay, go',
      chipsNote: 'Eight types. You only get one.'
    },

    how: {
      title: 'Quick rundown',
      steps: [
        ['Answer', 'Pick whatever feels most like you. There are no wrong ones.'],
        ['Hang on', 'We do some very serious math. It takes a few seconds.'],
        ['Meet yourself', 'You get a character, a recap and a card you can post.']
      ],
      button: 'Got it'
    },

    intro: {
      title: 'Ready?',
      meta: '{n} questions, about {m} min. No wrong answers, promise.',
      button: 'Start'
    },

    quiz: {
      back: 'Back',
      progress: 'Question {n} of {total}'
    },

    processing: {
      title: 'Working it out',
      lines: ['Reading your answers', 'Judging you (lovingly)', 'Almost done']
    },

    reveal: {
      serial: 'Type {n} of 8',
      recapBtn: 'See my recap',
      cardBtn: 'Get my card',
      mascotAlt: '{name} mascot'
    },

    recap: {
      kicker: 'Your 2026',
      matches: 'Close seconds',
      picks: 'What you picked',
      pickQ: 'Question {n}',
      take: 'Take it with you',
      cardBtn: 'Get my card',
      retake: 'Retake',
      tabsLabel: 'Recap pages',
      tabs: ['Cover', 'Matches', 'Your picks', 'Card']
    },

    share: {
      heading: 'Your card',
      saveBtn: 'Save image',
      shareBtn: 'Share',
      feedBtn: 'Feed size (4:5)',
      storyBtn: 'Story size (9:16)',
      retake: 'Retake',
      cardTop: '2026 WRAP-UP',
      cardNo: 'NO. {n} / 08',
      cardFoot: 'MAKE YOURS',
      shareTitle: 'My 2026 type',
      alt: 'Collectible card: {name}'
    },

    home: {
      label: 'Home',
      confirmTitle: 'Leave the quiz?',
      confirmBody: 'Your answers are saved, so you can pick up where you left off.',
      stay: 'Stay',
      leave: 'Go home',
      resume: 'Pick up where I left off',
      seeResult: 'See my result',
      fresh: 'Start fresh',
      freshTitle: 'Start over?',
      freshBody: 'This clears your saved answers.',
      freshYes: 'Clear them'
    },

    sound: {
      label: 'Sound',
      on: 'Sound on',
      off: 'Sound off',
      volume: 'Sound effects',
      volumeNote: 'Spotify volume is controlled in its player; this slider adjusts the quiz sound effects.',
      music: 'Music',
      openMusic: 'Playlist',
      closeMusic: 'Close player and stop music',
      tapResume: 'Music is paused. Press play in the player to restart it.',
      spotifyNote: 'Plays through Spotify, which sets its own cookies. Logged in to Spotify in this browser? You hear full songs. Otherwise you get previews.'
    }
  },

  /* ---- Quiz ----------------------------------------------------------- */
  questions: [
    { q: "Let's start at the beginning. How did 2026 actually go?", a: [["Nothing went according to plan, obviously.", 1], ["I had about 500 plans and even bigger dreams.", 2], ["I came prepared. Mostly.", 3], ["A lot happened, and I have people to tell about it.", 4]] },
    { q: "What did you spend way too much time thinking about?", a: [["Random possibilities that led somewhere unexpected.", 1], ["The future version of myself.", 2], ["Everything I needed to get done.", 3], ["Things people said three weeks ago.", 4]] },
    { q: "Which sentence sounds most like your 2026?", a: [["Wait, how did I end up here?", 1], ["Just imagine what I could become.", 2], ["One thing at a time. Get it done.", 3], ["You actually had to be there.", 4]] },
    { q: "What was your favourite kind of progress?", a: [["Finding something new I never expected to enjoy.", 1], ["Finally seeing one of my big ideas take shape.", 5], ["Getting better at something through practice.", 6], ["Making it through something I thought would break me.", 7]] },
    { q: "Pick the most accurate description of your camera roll.", a: [["Screenshots of things I might need someday.", 3], ["Pictures with people I wish I could see more often.", 4], ["Random things I saw while doing absolutely anything else.", 1], ["A collection of memories I didn't realise mattered.", 6]] },
    { q: "What happened to your New Year's resolutions?", a: [["They evolved into completely different plans.", 1], ["Still dreaming. Still planning. Still believing.", 2], ["I made a list. The list made another list.", 3], ["I realised I needed a different kind of year.", 8]] },
    { q: "What did you do when you had a free afternoon?", a: [["Went somewhere or tried something on impulse.", 1], ["Worked on an idea I couldn't stop thinking about.", 5], ["Caught up with people or had a long conversation.", 4], ["Did absolutely nothing, and honestly needed it.", 8]] },
    { q: "What was your relationship with deadlines this year?", a: [["I somehow found myself doing something else first.", 1], ["I had a vision. The timing was a separate issue.", 2], ["I knew the deadline, the steps and the backup plan.", 3], ["I survived. That's what matters.", 7]] },
    { q: "Which compliment would mean the most to you?", a: [["You make things happen.", 5], ["You've grown so much.", 6], ["I don't know how you kept going.", 7], ["You bring people together.", 4]] },
    { q: "What was your biggest source of motivation?", a: [["The possibility of something exciting happening.", 1], ["The person I want to become.", 2], ["Knowing I had things to finish.", 3], ["The people who believed in me.", 4]] },
    { q: "How many times did you change your mind about something important?", a: [["Enough times to call it character development.", 6], ["I kept discovering new possibilities.", 2], ["I adjusted the plan and kept moving.", 3], ["I needed a fresh start more than once.", 8]] },
    { q: "What did you learn about yourself this year?", a: [["I'm more adventurous than I thought.", 1], ["I have bigger ambitions than I admitted.", 2], ["I'm capable of being more disciplined.", 3], ["I care about people more than I realised.", 4]] },
    { q: "What does your ideal weekend look like?", a: [["A spontaneous plan that turns into a story.", 1], ["Time to dream, plan or create something.", 2], ["A satisfying reset and a fresh to-do list.", 3], ["Good food, good company and no rush.", 4]] },
    { q: "What was the most satisfying thing you did?", a: [["Started something I had been putting off.", 5], ["Realised I wasn't the same person I was before.", 6], ["Got through a difficult situation.", 7], ["Finally gave myself permission to slow down.", 8]] },
    { q: "Which tab would probably be open on your browser right now?", a: [["Something completely unrelated to what I was doing.", 1], ["A guide to achieving a very ambitious goal.", 2], ["A calendar, spreadsheet or productivity tool.", 3], ["A conversation I forgot to reply to.", 4]] },
    { q: "What did you do with an idea you couldn't stop thinking about?", a: [["Followed it somewhere unexpected.", 1], ["Imagined approximately 47 different possibilities.", 2], ["Made a plan and broke it into steps.", 3], ["Actually started building it.", 5]] },
    { q: "Which situation sounds most familiar?", a: [["I had to figure things out as I went.", 1], ["I kept imagining how things could be better.", 2], ["I was the one keeping everything organised.", 3], ["I was the person everyone came to talk to.", 4]] },
    { q: "What kind of achievement made you proud?", a: [["Something I created from scratch.", 5], ["Something that once felt impossible.", 6], ["Something I managed to survive.", 7], ["Something that helped me feel like myself again.", 8]] },
    { q: "If 2026 had a soundtrack, what would it sound like?", a: [["A chaotic playlist with no consistent genre.", 1], ["An inspirational montage soundtrack.", 2], ["A focused study or work playlist.", 3], ["A playlist full of songs connected to people.", 4]] },
    { q: "What did you do when things didn't go your way?", a: [["Found another route, even if it was unexpected.", 1], ["Reminded myself that the bigger picture still mattered.", 2], ["Reworked the plan and tried again.", 3], ["Took a moment, then picked myself back up.", 7]] },
    { q: "Which version of you showed up most often?", a: [["The curious one who wanted to try everything.", 1], ["The ambitious one with a million ideas.", 2], ["The responsible one who kept things moving.", 3], ["The social one who always had something to say.", 4]] },
    { q: "What did you wish you had more time for?", a: [["Exploring new interests and experiences.", 1], ["Turning all my ideas into something real.", 5], ["Learning, improving and growing.", 6], ["Resting without feeling guilty about it.", 8]] },
    { q: "What is something you no longer want to carry into next year?", a: [["The fear of trying something unfamiliar.", 1], ["Doubting every big idea before starting.", 2], ["The pressure to have everything figured out.", 3], ["Expecting myself to handle everything alone.", 7]] },
    { q: "Which tiny moment would you happily experience again?", a: [["An unexpected adventure that made the day.", 1], ["The moment an idea finally clicked.", 5], ["A moment when I realised how much I'd grown.", 6], ["A peaceful moment when nothing needed fixing.", 8]] },
    { q: "How would your friends describe your role in the group?", a: [["The one who comes up with random plans.", 1], ["The one with big ideas and ambitious goals.", 2], ["The one who remembers all the details.", 3], ["The one who keeps the conversation alive.", 4]] },
    { q: "What did 2026 teach you about failure?", a: [["Sometimes a wrong turn leads somewhere interesting.", 1], ["A setback doesn't mean the dream is over.", 2], ["A better plan can make all the difference.", 3], ["I can recover from more than I thought.", 7]] },
    { q: "Which achievement deserves more credit than you gave it?", a: [["Finally starting instead of just thinking about it.", 5], ["Becoming more confident in who I am.", 6], ["Getting through days nobody knew were difficult.", 7], ["Learning to take care of myself.", 8]] },
    { q: "If you could send one message to January-you, what would it be?", a: [["Be open to the unexpected.", 1], ["Don't make your dreams smaller.", 2], ["Stay consistent. It adds up.", 3], ["The people you meet will matter.", 4]] },
    { q: "What are you taking with you into 2027?", a: [["My curiosity and willingness to explore.", 1], ["My ambition and all the possibilities ahead.", 2], ["My determination to keep showing up.", 3], ["The relationships and memories that mattered.", 4]] },
    { q: "And finally, how would you describe the person you became?", a: [["A little unpredictable, but full of stories.", 1], ["Still dreaming, but getting closer.", 2], ["More capable than I used to be.", 3], ["Someone who made it through and is still here.", 7]] }
  ],

  /* c = the colour world for that result. tag = short line, desc = a few words more. */
  results: [
    { id: 1, name: 'The Side Quest Addict', c: '#B5E6C8', tag: 'Detoured, delighted, not sorry.', desc: 'You said ten minutes and showed up with a snack, a story and no explanation. The detour was the point.' },
    { id: 2, name: 'The Delulu Visionary', c: '#D7B9FF', tag: 'Big plans, bigger vibes.', desc: 'Some of it actually happened, which is more than anyone expected, including you.' },
    { id: 3, name: 'The Checklist Final Boss', c: '#D9D6E6', tag: 'Every box ticked. Every one.', desc: 'Your to-do list is scared of you. If it was not ticked off, it was not real.' },
    { id: 4, name: 'The Human Group Chat', c: '#FFB9CF', tag: 'Always on, always in the loop.', desc: 'You knew the news before the news did, and you replied to all seventeen unread chats.' },
    { id: 5, name: 'The Idea-to-Reality Merchant', c: '#F5D77E', tag: 'Ideas in, finished things out.', desc: 'You had a thought in the shower and by Friday it existed. Annoyingly efficient.' },
    { id: 6, name: 'The Character Development Arc', c: '#A8E5E8', tag: 'Rough start, great ending.', desc: 'Strong middle, glow-up finish. Everyone watched it happen and nobody is surprised.' },
    { id: 7, name: 'The Still-Standing Legend', c: '#FFCBA4', tag: 'Dented, still here.', desc: 'Plenty went sideways and you are still standing, slightly dented, completely fine.' },
    { id: 8, name: 'The Soft Reboot', c: '#DCEBFA', tag: 'A gentle restart, right on time.', desc: 'You took a break, rebooted, and came back running smoother. Nobody gets to rush that.' }
  ]
};
