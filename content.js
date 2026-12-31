/* ============================================================
   THE CODEX — ALL THE WORDS LIVE IN THIS FILE
   ============================================================

   HOW TO EDIT

   Each file in the directory is one block below that looks like:

       {
         title: "Recruitment",
         body: `
           ...the text...
         `
       },

   - To add a file, copy a whole block (from { to },) and paste it
     where you want it. The numbering sorts itself out.
   - To remove a file, delete its block.
   - To reorder, cut and paste blocks.

   Inside a body you can write:

       A plain paragraph. Leave an empty line between paragraphs.

       ## A sub-heading

       - a bullet point
       1. a numbered point

       > a quotation

       **bold words**   *italic words*

       | Column one | Column two |      <- a table; first row is the header.
       | cell       | cell       |         Use " / " in a cell for a new line.

       {{Our Oath}}   <- a link to another file. Write that file's title
                         exactly as it appears, inside double curly brackets.

       A file can be kept out of the directory by adding these two lines
       under its title. It is then reached only through a link:

           hidden: true,
           parent: "Recruitment",

       To start a new group in the directory, add this line under the title
       of the first file in the group:

           section: "Technology",

       ((shield 3))   <- a rank mark in the style of the Brotherhood's armour
                         decals. The number is the tier, 1 (lowest) to 7:
                         1 hollow shield, 2 solid shield, 3 shield and chevron,
                         4 shield and two chevrons, 5 shield under two bars,
                         6 winged shield with sword and lozenge, 7 winged
                         shield with three lozenges.

       A file gets a stamp under its title automatically: RESTRICTED for a
       hidden file, OOC for a file with (OOC) in its title, IN FORCE for a
       file whose first line says so. To choose the stamp yourself, add a
       line under the title:   stamp: "DRAFT",   (or stamp: "", for none)

       The word [REDACTED] is shown as a solid bar.

       [[Anything in double square brackets]] shows up highlighted on
       the site. These mark the bits that still need filling in.
       Search this file for [[ to find them all.

   One rule: do not use the backtick character ( ` ) inside a body.
   ============================================================ */

var CODEX = {};

CODEX.settings = {
  tabTitle:       "Utah Chapter • Codex",           // browser tab
  headerName:     "Utah Chapter",                   // top left
  headerTerminal: "Project: Phoenix",               // top left, after the //
  coverLine:      "The Utah Brotherhood of Steel",  // small line above the big title
  coverLineOutcast: "The Hidden Valley Brotherhood Outcasts",   // the same line in the hidden Outcast colours
  title:          "CODEX",
  motto:          "Honour Arthur Maxson. Preserve his teachings. Uphold the Codex. Serve the Brotherhood.",
  credits:        "By Decree of Elder Titus\nCredited to Proctor Grayson Creed & Sentinel Maxson Black",
  footerRight:    "Scribe Archive // Read Only",    // bottom right
  // bottom bar status line. The part in [square brackets] blinks.
  footerUplink:   "Uplink: Lost Hills [NO SIGNAL] // Courier: en route",
  footerUplinkOutcast: "Uplink: SEVERED // Lost Hills: [STANDING BY]",   // shown only in the hidden Outcast colours

  // Shown under the cover only in the hidden Outcast colours: a quote, then who signed off.
  // Delete these two lines to remove it.
  outcastQuote:   "We did not die with Victory, we only lay, dormant and waiting, lest Tyranny rises again. We are the sword and shield, the true sons and daughters of Maxson, and we shall never die. Semper Invicta.",
  outcastSignoff: "Connection Severed by: Protector Commissar [REDACTED]",

  // Sound files. If a file listed here exists in the "sounds" folder, the
  // site plays it. If it is missing, the built-in sound is used instead.
  // Several files in one list means one is picked at random each time.
  sounds: {
    // one key press, while a file prints out
    type: [
      "sounds/ui_hacking_charsingle_01.wav",
      "sounds/ui_hacking_charsingle_02.wav",
      "sounds/ui_hacking_charsingle_03.wav",
      "sounds/ui_hacking_charsingle_04.wav",
      "sounds/ui_hacking_charsingle_05.wav",
      "sounds/ui_hacking_charsingle_06.wav"
    ],
    // a looping sound to run under the print-out instead of single key presses
    // (for example "sounds/ui_hacking_charscroll_lp.wav")
    scroll: [],
    // opening a file
    page: [
      "sounds/ui_hacking_charenter_01.wav",
      "sounds/ui_hacking_charenter_02.wav",
      "sounds/ui_hacking_charenter_03.wav"
    ],
    // going back to the directory
    back: [
      "sounds/ui_hacking_charenter_01.wav",
      "sounds/ui_hacking_charenter_02.wav",
      "sounds/ui_hacking_charenter_03.wav"
    ],
    button: [],   // pressing a button
    hover:  [],   // moving over a directory line
    done:   []    // "copied" confirmation
  }
};

CODEX.files = [

  /* ---------------------------------------------------------- 01 */
  {
    title: "Operating This Terminal",
    section: "Orientation",   // heading shown above this file in the directory
    body: `
      ## Finding your way

      - Pick a file from the directory, or use PREV and NEXT to read straight through.
      - The left and right arrow keys also turn the page. Escape returns to the directory.
      - In the directory, the up and down arrows move through the list and Enter opens a file.
      - Type a word into SEARCH to find every file that mentions it.

      ## Copying text

      - Everything here is ordinary text. Select it and copy it as you would anywhere else.
      - COPY FILE, at the top right of each file, copies the whole file at once.
      - To send someone a file, copy the page address. Each file has its own.

      ## The buttons at the top

      - COLOR steps the screen through blue, green and orange.
      - SOUND turns the terminal sounds on and off.
      - MOTION turns the typing and screen effects on and off. Clicking the text
        while it is typing shows the rest at once.

      ## IC and OOC

      - Files marked (IC) describe how the Brotherhood behaves in character.
      - Files marked (OOC) are rules for players, out of character. Server rules
        always come first: where anything in this Codex conflicts with them, the
        server rules win.
    `
  },

  /* ---------------------------------------------------------- 02 */
  {
    title: "Lexicon",
    body: `
      **CLASS:** Reference (OOC) // **APPLIES TO:** All members // **STATUS:** In force

      The terms used in this Codex, and what they mean here.

      ## Roleplay terms

      | Term | Meaning |
      | IC | In character. What your character says, does and knows. |
      | OOC | Out of character. What you, the player, say and know. |
      | PK | Perma-kill. A sanctioned killing of a character. It needs a valid reason under the server rules and staff approval. |
      | CK | Character kill. The character is removed from the server entirely. It needs Management approval. |
      | FearRP | The server's rule on when you must comply. You are under FearRP when two or more people have their weapons aimed at you and are giving commands; in power armor it takes three. A group of four or more is immune, and once you are handcuffed a single aimed weapon is enough to keep you under it. |
      | Metagaming | Using out-of-character knowledge in character. |
      | Minging | Playing to disrupt, or refusing to take the roleplay seriously. |
      | F3 | Your character's name, as it is shown in game. |
      | Staff / Management | The server's staff. Management is its senior level. |

      ## Faction terms

      | Term | Meaning |
      | Order / caste | One of the three branches of the chapter: Scribes, Knights or Paladins. |
      | Enlisted | Initiates, Senior Initiates and Aspirants: members who have not yet joined an order. |
      | NCO | Non-commissioned officer. See {{Orders and Ranks}} for the ranks. |
      | Officer | The ranks above the NCOs and below High Command. |
      | High Command | The High Council: the Heads of each order, the Scribe Proctor, the Knight Commander and the Paladin Commander. |
      | Born-in | A character born into the Brotherhood, approved by application through the Phoenix Discord. |
      | Whitelist | Access to the faction in game. It is issued only after the Oath is sworn. |
      | Blacklist | The record of those with previous crimes against the Brotherhood. |
      | Core faction | The Brotherhood, the NCR, Caesar's Legion and the Enclave Remnants. The server requires them to be hostile to one another. |
      | Outsider / wastelander | Anyone who is not a member of the Brotherhood. |
      | Abomination | Super mutants, ghouls, synths, psykers and mutated wildlife. See {{Abominations}}. |

      ## Equipment terms

      | Term | Meaning |
      | Branding | Marking a weapon with the chapter's brand and entering it in the Scribes' catalogue. |
      | Tech recycler | A faction machine. Its list decides what may be confiscated in a tech mugging. |
      | Tech mugging | The confiscation of dangerous technology from outsiders. See {{Tech Mugging}}. |
      | Prescription | A Scribe's written permission to use a controlled chem. See {{Chems and Prescriptions}}. |
      | Stash | Your personal storage. |
      | Black Market | The server's player-to-player market. |
    `
  },

  /* ---------------------------------------------------------- 03 */
  {
    title: "Introduction",
    // What this file shows instead while the secret Outcast colours are on:
    // the matching part of the old Eastern Codex. Delete these lines (down to
    // the closing "},") to have the file blacked out there instead.
    outcast: {
      title: "Preface: The Living Interpretation",
      body: `
      **SOURCE:** The Eastern Codex, Preface // **ARCHIVE:** Citadel Archive Vault 01-A // **STATUS:** Recovered

      Brotherhood of Steel, Eastern Division. Doctrinal Volume of the Lyons
      Chapter. Authorized by Elder Jameson Longsworth; recorded by Chapter
      Advisor Maxson Black.

      ## Archival proclamation

      Filed within the Eastern Strategic Archive under High Doctrinal Record.
      This volume constitutes binding military guidance, philosophical
      directive, and structural authority for all sworn personnel operating
      under the banner of the Lyons Chapter.

      This volume stands as the complete doctrinal expression of the Eastern
      Chapter. It does not replace the original Codex authored by Roger Maxson;
      it was interpreted for the conditions of the Capital Wasteland, and now
      again for the Mojave.

      The Western Codex preserved humanity from repeating the Great War. The
      Eastern Codex ensures humanity survives long enough to benefit from that
      preservation.

      > Steel alone cannot inherit the earth. Flesh must endure beside it.

      ## Scholarly annotation

      Doctrine evolves under fire. Preservation without adaptation becomes
      extinction.
      `
    },
    body: `
      This is the Codex of the Utah Chapter of the Brotherhood of Steel. It sets
      out who we are, what we believe, how we are organised, and what is expected
      of every Brother and Sister who wears our colours.

      ## Who we are

      The Utah Chapter is no new arrival. It has held its ground here for
      generations, and in all that time it has kept to the Brotherhood as Roger
      Maxson founded it: a closed order of soldiers and scholars, sworn to gather
      the technology of the old world and to keep it out of hands that cannot be
      trusted with it.

      ## Enforcers, not saviours

      Some chapters have set the mission aside to play protector to the wasteland;
      Utah has not. We are not here to govern outsiders, to feed them, or to fight
      their wars for them. We are here to see that the weapons which ended the old
      world are never turned loose on what is left of it.

      That makes us enforcers. Where dangerous technology is found, we take
      custody of it; where it is being misused, we put a stop to it. Outsiders who
      keep to their own business have nothing to fear from us, though they have
      nothing to expect from us either, and if they are better off for our being
      here, that is a consequence of the mission rather than a part of it.

      ## The Codex

      Every member, from the newest Initiate to the Elder, is bound by this
      document, and not knowing what it says is no defence for breaking it. It may
      be amended only by the Elder, and an amendment takes effect once it is
      recorded here.
    `
  },

  /* ---------------------------------------------------------- 04 */
  {
    title: "History of the Brotherhood",
    // What this file shows instead while the secret Outcast colours are on:
    // the matching part of the old Eastern Codex. Delete these lines (down to
    // the closing "},") to have the file blacked out there instead.
    outcast: {
      title: "The Schism and Succession",
      body: `
      **SOURCE:** The Eastern Codex, Books VII and XI // **ARCHIVE:** Citadel Archive Vault 01-A // **STATUS:** Recovered

      ## Book VII: The schism and lessons of fracture

      Archive classification: internal historical record.

      When ideological conflict arose with those later known as the Outcasts, the
      Elder chose non-aggression. The Codex records:

      > Division is preferable to internal war.

      Steel may separate without shattering.

      *Scholarly reflection:* Survival sometimes demands separation rather than
      annihilation.

      ## Book XI: Succession

      Following Elder Lyons, command passed to Sarah Lyons, who maintained the
      Doctrine of the Shield.

      Succession criteria:

      - Tactical mastery.
      - Codex literacy.
      - Moral fortitude.

      No Elder shall assume command without Council confirmation.

      *Continuity directive:* Leadership transition must preserve doctrinal
      integrity above personal legacy.
      `
    },
    body: `
      ## Mariposa

      The Brotherhood began with a mutiny. In October 2077, soldiers of the United
      States Army guarding the Mariposa Military Base in California learned what
      the scientists there were doing: testing the Forced Evolutionary Virus on
      military prisoners. Captain Roger Maxson took command of the base and had
      the scientists questioned and executed, and on the 20th of October he went
      on the radio and declared his unit in full desertion from the Army.

      Three days later the bombs fell, and there was no longer a government left
      to desert from.

      ## The Exodus

      Maxson led the soldiers and their families out of Mariposa and across the
      ruined country to the bunker at Lost Hills. Many did not survive the march,
      Maxson's own wife among them; those who did became the first of the
      Brotherhood of Steel.

      ## The founding

      Maxson gave his people a purpose that would outlast him: they would gather
      the technology of the old world and guard it, so that the mistakes which
      ended that world could never be made again. From him came the orders of
      Scribes, Knights and Paladins, the rule of the Elders, and the first words
      of the Codex. He died in 2135, and his line led the Brotherhood after him.

      ## The chapters

      In the generations since, expeditions have carried the Brotherhood far from
      Lost Hills. Some returned, while others put down roots and became chapters
      in their own right, each one shaped by the land it found itself in.

      Not all of them kept to the founder's path. In the east, Elder Lyons turned
      his chapter to defending the people of the Capital Wasteland, and those who
      would not follow him left as the Outcasts to carry on recovering technology.
      In the west, the Mojave chapter was all but broken in open war with the New
      California Republic.

      ## Arthur Maxson

      Arthur Maxson, born in 2267, is the last of the founder's line. He was made
      Elder of the eastern chapter in 2283, at the age of sixteen, the youngest
      Elder the Brotherhood has ever had. He brought the Outcasts back into the
      fold, turned his chapter back to the recovery of technology, and restored
      contact with the Elders of the west.

      That is why this chapter honours him: he showed that a chapter which had
      drifted from the mission could be brought back to it.

      ## The road east

      Roger Maxson never meant the Brotherhood to stay behind a single door. In
      his own lifetime he sent teams east from Lost Hills to learn what was left
      of the country, claiming shelters along the way to stage them from. The Utah
      Chapter traces its line to those first expeditions; its founders carried his
      orders exactly as he gave them, and the chapter has never had cause to
      rewrite them.

      ## Cut off

      For generations the chapter answered to Lost Hills. Then the Brotherhood in
      the west went to war with the New California Republic over who should hold
      the old world's technology; it won its early battles, lost the war, and
      retreated behind its bunker doors. In 2276 the Mojave chapter lost more than
      half of its Knights and Paladins at HELIOS One, and the road west was
      closed.

      The chapter has no long-range communications array, and with the road shut
      it had no other way to reach Lost Hills. Its founders came east as a small
      expedition carrying short-range field radios, whose signals die in the
      mountains between Utah and California, and the pre-war relay stations that
      might have carried them further were stripped or burned out long ago.

      The chapter has never built an array of its own, and that is by choice. A
      signal strong enough to reach Lost Hills would also tell the Republic, the
      Legion and every tribe in Utah exactly where the bunker is and what is kept
      inside it, and New Canaan showed what follows once that is known.

      So, for years, Utah stood on its own. Only recently has contact begun again,
      and only by courier: word is carried west by vertibird and by ground
      transport, and the answers come back the same way.

      ## The land we hold

      Utah wasn't hit as hard as other areas. Zion Canyon came through the Great
      War nearly untouched, although Salt Lake City did not, and its ruins are no
      place for the careless. The old Interstate 80 belongs to the 80s, the tribe
      that took its name from the road, while lesser tribes hold the country
      around them.

      ## New Canaan

      For years, the nearest thing to civilisation here was New Canaan: a
      settlement of the faithful, built in the ruins of Ogden on the shore of the
      Great Salt Lake. In 2281 the White Legs burned it to the ground, and they
      did not do it with spears; an agent of Caesar's Legion had led them to pre-
      war armories and taught them to use what they found inside.

      The chapter has not forgotten New Canaan. A single store of old-world
      weapons, opened by the wrong hands, was enough to end a city, and keeping
      that from happening again is why we are here.
    `
  },

  /* ---------------------------------------------------------- 05 */
  {
    title: "The Future of Utah",
    // What this file shows instead while the secret Outcast colours are on:
    // the matching part of the old Eastern Codex. Delete these lines (down to
    // the closing "},") to have the file blacked out there instead.
    outcast: {
      title: "Philosophy of Steel and Flesh",
      body: `
      **SOURCE:** The Eastern Codex, Book XII and Final Declaration // **ARCHIVE:** Citadel Archive Vault 01-A // **STATUS:** Recovered

      ## Book XII: Philosophy of steel and flesh

      The Eastern Codex answers a single question: what is the purpose of
      preservation?

      Technology without humanity is relic worship. Humanity without technology
      repeats annihilation. The Lyons Chapter exists to hold both in
      equilibrium.

      *Doctrinal reflection:* Without purpose, preservation becomes obsession.
      Without discipline, protection becomes tyranny.

      ## Final declaration

      The Eastern Codex is not rebellion. It is an interpretation under fire. It
      affirms:

      - Steel must protect flesh.
      - Knowledge must serve survival.
      - Power must answer to principle.

      The Chapter stands not as conqueror, but as guardian.

      **Ad Victoriam.**
      `
    },
    body: `
      We seek to bring order back to the wasteland and to give it some measure of
      stability, but that is not our sworn duty.

      Our duty is the one Roger Maxson gave us: to gather the technology of the
      old world and keep it from those who would repeat its mistakes. Where order
      serves that duty, we will build it; where it does not, we will not spend
      Brotherhood lives chasing it.

      Utah is ours to hold. What the wasteland makes of the peace we leave behind
      us is the wasteland's own affair.
    `
  },

  /* ---------------------------------------------------------- 06 */
  {
    title: "Recruitment",
    section: "Induction",   // heading shown above this file in the directory
    body: `
      **CLASS:** Procedure // **APPLIES TO:** Recruiters // **STATUS:** In force

      ## In brief

      - **Who may recruit:** Knights, Scribes and Paladins, every rank above them,
        and Drill Sergeant Gutsy.
      - **Who may be recruited:** humans free of mutation, who come willingly, are
        sound of mind, and are not sworn to another faction.
      - **Background check:** the recruiter checks the candidate against the
        blacklist for previous crimes against the Brotherhood.
      - **Origin:** the recruiter verifies where the candidate comes from, and
        whether or not they are a born-in.
      - **How it goes:** the recruiter interviews and vouches for the candidate.
        The candidate is given access to the Codex, swears the Oath, and is
        entered into the rolls as an Initiate under a superior.
      - **The recruiter's burden:** for a recruit's first two weeks, the one who
        vouched for them answers for their conduct.

      ## For recruiters

      The full procedure, step by step, is in the training manual:

      {{Recruit Training Manual}}
    `
  },

  /* ---------------------------------------------------------- hidden */
  {
    title: "Recruit Training Manual",
    hidden: true,            // not shown in the directory
    parent: "Recruitment",   // the file it is opened from, and goes back to
    body: `
      **CLASS:** Procedure, restricted // **APPLIES TO:** Recruiters // **STATUS:** In force

      Work through the steps in order.

      ## Before you begin

      - **The recruiter's burden.** For your recruit's first two weeks in the
        faction, you are responsible for their conduct. Any failure, stupidity or
        Codex violation on their part may bring punishment on you as well, shared
        or separate.
      - **Supervision.** NCOs are the Brotherhood's main instructors. A Squire may
        only train a recruit with an NCO or above supervising at all times. Do
        not start training unless an NCO or above is present to issue armor and
        the whitelist.
      - **Removal.** If at any point you judge a recruit unfit for service, you
        may remove them from the base. If they refuse to leave, deadly force is
        authorised.

      ## Step 1: Introduction

      1. Ask the recruit for their name (F3), and give yours if you wish. Every
         recruit needs a proper first and last name. If the name is ridiculous,
         copies a name from the lore or is mingey, have them change it or escort
         them out of the bunker.
      2. Check the recruit's stash, inventory and backpacks over a Discord
         stream. Anything that violates the Codex, or that points to espionage or
         ties to a hostile faction, is an instant denial. Report anyone you deny
         to a Paladin or an Officer.
      3. Check the recruit against the blacklist for previous crimes against the
         Brotherhood. Anyone on it is denied.
      4. Verify where the recruit comes from, and whether or not they are a
         born-in. See Step 8.
      5. Ask what they know about the Utah Chapter, and whether they are up to
         date with our current lore.
      6. Tell them your rank and role, then explain the chapter's orders.
      7. Tell them that all technology they hold now, or bring into the faction
         later, belongs to the Utah Chapter. If they ever leave, they hand it all
         in or are branded a defector. If they will not agree to this, escort
         them out.

      ## The orders, in brief

      | Order | What they do |
      | Paladins | Codex enforcement, punishment and courts martial, clandestine operations, hunting those marked for a PK, guard details. Paladins may detain any member of the Brotherhood in the course of their duties. |
      | Knights | The backbone of the infantry, and the wearers of our most common power armor, the T-45. They hold most extractors and run the Brotherhood's patrols. |
      | Scribes | Crafting, record-keeping, chem prescriptions and logistics. |
      | Initiates | New members. They are mentored by those above them and shaped into well-rounded soldiers and Scribes. |

      The full chart is in {{Orders and Ranks}}.

      ## Step 2: The mission and the motto

      - Explain the mission: we gather the technology of the old world and keep
        it from those who would misuse it. We are enforcers, not saviours. See
        {{Introduction}}.
      - "Ad Victoriam" means "to victory".
      - "Semper Invictus" means "always undefeated". It is the chapter's second
        call, given in victory or as a sign of the chapter's will to succeed
        against all odds.

      ## Step 3: The Codex crash course

      The Codex is the Brotherhood's law and its core ideals. Give the recruit
      access to the Codex, cover the points below, then tell them to read the
      whole of it in their own time.

      - **Chems.** Every pre-war chem is permitted. Every post-war chem is
        forbidden, Jet and its variants included. Psycho, Buffout and Daytripper
        need a prescription from a Senior Scribe or above. See
        {{Chems and Prescriptions}}.
      - **Duty.** No disobedience and no dereliction of duty.
      - **Loyalty.** No association with hostile groups or people.
      - **Voice.** (OOC) All members must be in voice chat while on duty.
      - **Alcohol.** None on duty. Officers and above, and all Paladins, do not
        drink at all.
      - **Gambling.** Only with a written one-day pass from an Officer or the
        High Command of your caste, with a limit of 10,000 caps lost and your
        finances reported before and after. See {{Alcohol and Gambling}}.
      - **Branding.** Every weapon is branded and catalogued before it is used.
        See {{Core Tenets (IC)}}.

      ## Step 4: The Chains That Bind

      - Orders travel down the chain one link at a time, and concerns travel up
        it the same way. Caste leadership gives orders to those directly beneath it.
      - The Elder is the one exception. When no other member of High Command is
        present, the Elder may give orders directly to any member of the chapter.
      - See {{The Chains That Bind}}.

      ## Step 5: Rules in the field

      - **Rules of engagement.** Fire only if you are fired upon, or on the order
        of an NCO or above. Kill-on-sight creatures are the exception.
      - **Abominations.** Feral ghouls and mutated wildlife are killed on sight,
        dogs excepted. Super mutants are immediately hostile. Non-feral ghouls,
        synths and psykers are distrusted. Follow the server rules on escalation.
        See {{Abominations}}.
      - **Relations.** Only Officers may discuss relations with other factions,
        and only High Command may make deals. Damaging relations is a Capital
        offence. See {{Foreign Policy}}.
      - **Technology.** Brotherhood technology is never traded, sold or lent to
        an outsider. Technology may be bought from outsiders; check the
        #tech-trading-hub channel for prices before you buy. See
        {{The Sanctity of Technology}} and {{Tech Mugging}}.
      - **Patrols.** A patrol needs two or three members, and is led by a senior
        enlisted member with an NCO's supervision or approval. The more of you
        there are, the less likely the group is to be put under FearRP.

      ## Step 6: Armor and capture

      - (OOC) If you are captured, equipped items, weapons and armor cannot be
        forced off you or out of your stash. The exception is another faction's
        own armor: if you hold it, that faction may stash-check you and take it back.
      - If someone demands your Brotherhood armor or branded weapons, the answer is no.
      - Losing your armor or your designated weapons is a Capital offence.
      - Enemies will capture you to learn what you know and to steal faction gear.
        Do not give them your name (F3). Do not touch your inventory while cuffed
        or captured. Do not speak to your captors.
      - (OOC) Captors cannot make you break faction ideology, even under FearRP.
        That includes betraying the faction or handing over information or gear.

      ## Step 7: Base tour

      - Walk the recruit around the base and show them the key locations.
      - If they are new to the server, explain how to level properly.
      - Explain the stash, how faction lockers work, and how the faction's own
        machines work: the Tech Recycler and the Fusion Core Reactor.
      - Show them every exit and the common stash-camping spots, and teach them
        how to enter the stash room safely so that they are not kidnapped.

      ## Step 8: Born-ins

      Encourage your recruit to write and submit a born-in application through
      the Phoenix Discord. It makes for a smooth recruitment and gives the
      chapter an extra layer of security.

      A born-in member:

      - has separate promotion requirements,
      - is able to become an NCO,
      - starts as a Senior Initiate on enlistment,
      - has access to the Quartermaster system for power armor and faction armaments.

      VIP born-ins do not need an application, as long as their born-in status
      is recorded in the #recruitment-log format.

      ## Step 9: The PK Oath

      The Oath is mandatory for every recruit and every member, with no exceptions.

      1. The recruit posts the Oath. See {{Our Oath}} for the wording.
      2. Take a screenshot that shows the recruit's name, the Oath and their description.
      3. Post the screenshot in the induction log so that it is filed.
      4. Only then issue armor and the whitelist. Never before.

      ## Step 10: After recruitment

      Go to the #identity-terminal channel in Discord. This is where the chapter
      tracks each member's performance and logs permanently issued equipment
      and other logistics.
    `
  },

  /* ---------------------------------------------------------- 07 */
  {
    title: "Our Oath",
    // What this file shows instead while the secret Outcast colours are on:
    // the matching part of the old Eastern Codex. Delete these lines (down to
    // the closing "},") to have the file blacked out there instead.
    outcast: {
      title: "Oaths of the Brotherhood",
      body: `
      **SOURCE:** The Eastern Codex, Book IV // **ARCHIVE:** Citadel Archive Vault 01-A // **STATUS:** Recovered

      *Ceremonial protocol:* All oaths shall be administered beneath the Chapter
      banner. Power armor gauntlet placed over heart plate. Witnessed by rank
      authority.

      ## 4.1 Oath of Initiation

      > By steel and by sacrifice, I (your name) bind myself to the Brotherhood and Codex. I shall preserve knowledge. I shall defend humanity. I shall not falter before radiation, mutation, or fear. I give my life to the chapter. Ad Victoriam.

      (OOC) Breaking this oath is grounds for a PK.

      ## 4.2 Oath of the Scribe

      > I, (your name), swear my mind, my memory, and all knowledge I possess to the Scribes Caste of the Brotherhood of Steel, and I bind my research, my records, and my discoveries to the Order alone, guarding them with unwavering discipline and devotion under the Elder and in accordance with the Codex. No classified study or sacred archive shall pass my lips without authorization, and any breach of entrusted knowledge will be regarded as treason, punishable by permanent removal and PK as decreed by command. Ad Victoriam.

      ## 4.3 Oath of the Knight

      > My armor is unbreaking. My weapon is disciplined. My will is indomitable. I stand as the sword and shield.

      ## 4.4 Oath of the Paladin

      > I, (your name), hereby swear my loyalty and life to The Codex, and the Brotherhood of Steel. It is our duty as Paladins to enforce its laws, and secure the future of The Brotherhood. Our loyalties lay in it, and its pages, for it is what governs us. May no corruption ever take root so long as I breathe. Hail Maxson.

      ## 4.5 Oath of the Elder

      > I shall interpret without corruption. I shall protect without tyranny. I shall bear the burden of every decision.
      `
    },
    body: `
      Every Initiate swears the Oath of Fraternity before a ranking member when they
      are accepted into the Brotherhood; it is spoken aloud, standing, and it is
      binding for life.

      > By steel and sacrifice, I, (your name), bind myself to the Brotherhood of Steel.
      > I shall uphold the Codex and protect the knowledge entrusted to me with my life.
      > The mistakes of the past shall be studied and collected to protect the future.
      > Ad Victoriam.

      ## What the Oath means

      Breaking the Oath is the gravest thing a member can do: whoever turns their
      back on it has turned their back on everyone who swore it beside them, and
      will be judged accordingly. See the file on Judgement and Penance.

      (OOC) Breaking the Oath is grounds for a PK.
    `
  },

  /* ---------------------------------------------------------- 08 */
  {
    title: "Initiate's Primer",
    body: `
      **CLASS:** Summary // **APPLIES TO:** New members // **STATUS:** In force

      The ten things a new member must not get wrong. Each one is set out in
      full in the file named beside it.

      1. **Read the Codex.** Not knowing it is no defence. See {{Introduction}}.
      2. **Keep the Oath.** Breaking it is grounds for a PK. See {{Our Oath}}.
      3. **Follow the chain.** Take orders from your direct superior, and take
         concerns to them as well. See {{The Chains That Bind}}.
      4. **Hold your fire.** Fire only if you are fired upon, or on the order of
         an NCO or above. See {{Rules of Engagement}}.
      5. **Brand your weapons.** Every weapon is branded and catalogued before it
         is used. See {{Core Tenets (IC)}}.
      6. **Never give up Brotherhood technology.** It is never sold, traded,
         gifted or lent. Losing your armor or designated weapons is a Capital
         offence. See {{The Sanctity of Technology}}.
      7. **No post-war chems.** Pre-war chems are permitted. Psycho, Buffout and
         Daytripper need a prescription. See {{Chems and Prescriptions}}.
      8. **No alcohol on duty, and no gambling without a pass.** See
         {{Alcohol and Gambling}}.
      9. **Do not discuss relations.** Only Officers may discuss relations with
         other factions, and only High Command may make deals. See
         {{Foreign Policy}}.
      10. **If you are captured, say nothing.** See {{Capture Protocol}}.
    `
  },

  /* ---------------------------------------------------------- 09 */
  {
    title: "Core Tenets (IC)",
    // What this file shows instead while the secret Outcast colours are on:
    // the matching part of the old Eastern Codex. Delete these lines (down to
    // the closing "},") to have the file blacked out there instead.
    outcast: {
      title: "Tenets of the Eastern Doctrine",
      body: `
      **SOURCE:** The Eastern Codex, Book II // **ARCHIVE:** Citadel Archive Vault 01-A // **STATUS:** Recovered

      *Ceremonial record:* The Seven Tenets are recited quarterly within the
      courtyard. Helmets are removed. Weapons remain secured. Silence is
      mandatory.

      ## 2.1 The Seven Eastern Tenets

      1. **Preservation of Knowledge.** All advanced technology shall be recovered, catalogued, and secured.
      2. **Protection of Humanity.** Non-combatants are not expendable resources.
      3. **Controlled Dissemination.** Technology may be deployed in service of long-term human stability.
      4. **Martial Discipline.** Force must be precise, decisive, and proportionate.
      5. **Fraternity.** Brother shall not raise arms against Brother except by lawful tribunal decree.
      6. **Vigilance.** Mutation, tyranny, and artificial domination are existential threats.
      7. **Endurance.** The Chapter must outlast every enemy.

      *Strategic commentary:* These tenets are not philosophy alone. They are
      operational filters through which every battlefield decision must pass.
      `
    },
    section: "Doctrine and Order",   // heading shown above this file in the directory
    body: `
      These are the beliefs every member is expected to hold and act on in character.

      1. **Technology is to be preserved.** The old world destroyed itself with
         tools it did not respect. We recover those tools and keep them from those
         who would misuse them.
      2. **The Brotherhood comes first.** It comes before personal gain, before
         friendships outside the walls, and before your own comfort.
      3. **Obey the Chains That Bind.** Discipline is what separates us from raiders
         in stolen armor.
      4. **Never abandon a Brother or Sister.** We bring our people home, and we
         bring their equipment home with them.
      5. **Knowledge is to be recorded.** What is learned and not written down is
         lost the moment its keeper dies.
      6. **Carry yourself with honour.** You represent the Brotherhood to everyone
         who sees you, so act like it.
      7. **Every weapon is branded and catalogued.** Any weapon held by the
         Brotherhood, whether issued or recovered, is marked with the chapter's
         brand and entered in the Scribes' catalogue with its type, its condition
         and the name of whoever carries it. An unbranded weapon is handed to a
         Scribe for cataloguing before it is used. Carrying uncatalogued arms is
         an offence.
    `
  },

  /* ---------------------------------------------------------- 10 */
  {
    title: "Core Tenets (OOC)",
    body: `
      **CLASS:** Player rules (OOC) // **APPLIES TO:** All players in the faction // **STATUS:** In force

      - Server rules always apply and come first. They are not repeated here.
      - This file covers only what is particular to the Brotherhood.

      ## Playing the Brotherhood

      - Play the Brotherhood as the Brotherhood. Its doctrine, its distrust of
        outsiders and its chain of command are not optional flavour.
      - As a core faction, we are hostile to the other core factions: the NCR,
        Caesar's Legion and the Enclave Remnants.
      - Stay in character while on duty, and keep in-character conflict in character.

      ## Faction property

      - Leaving the faction with its equipment is a defection, and needs Management
        approval beforehand.
    `
  },

  /* ---------------------------------------------------------- 11 */
  {
    title: "Orders and Ranks",
    // What this file shows instead while the secret Outcast colours are on:
    // the matching part of the old Eastern Codex. Delete these lines (down to
    // the closing "},") to have the file blacked out there instead.
    outcast: {
      title: "Foundations of Authority",
      body: `
      **SOURCE:** The Eastern Codex, Book I // **ARCHIVE:** Citadel Archive Vault 01-A // **STATUS:** Recovered

      > Order precedes victory. Discipline precedes order. Authority precedes discipline.

      ## 1.1 The chain of command

      *Command enforcement notice:* All operational structure derives legitimacy
      from codified hierarchy. Unauthorized assumption of authority constitutes
      insubordination.

      Authority within the Lyons Chapter flows as follows:

      - **Elder:** supreme doctrinal and strategic authority.
      - **Sentinel** (if appointed): executor of the Elder's will in martial matters.
      - **Paladins:** field commanders and guardians of the Codex.
      - **Knights:** operational backbone of the Chapter.
      - **Scribes:** custodians of knowledge and sacred machinery.
      - **Initiates:** probationary Brothers and Sisters of Steel.

      Obedience is mandatory. Debate is permitted only within formal council
      chambers. Public dissent undermines unity and is punishable.

      > A fractured Chapter is weaker than rusted steel.

      ## 1.2 The Elder's mandate

      *High Command directive:* The Elder carries strategic, moral, and
      operational accountability for all Chapter outcomes.

      The Elder shall:

      - Interpret the Codex in light of current threats.
      - Safeguard both technology and humanity.
      - Avoid tyranny.
      - Accept accountability before the Council.

      The Elder may be removed only by unanimous Council tribunal in cases of
      heresy, corruption, or abandonment of Brotherhood purposes.

      > The authority to command is secondary to the burden to protect.
      `
    },
    body: `
      **CLASS:** Roster // **APPLIES TO:** All members // **STATUS:** In force

      - Three orders: Scribes, Knights and Paladins.
      - Rank in each order runs: Entry Rank, NCO, Senior NCO, Officers, High Council.
      - The High Council is also called High Command.
      - Every member starts in the enlisted ranks before joining an order.
      - The Elder sits above all.

      ## Rank chart

      | ((shield 7)) **Elder** / Sentinel / Advisor (former Elders) |
      | Tier | Scribes | Knights | Paladins |
      | ((shield 6)) High Council | Head Scribe / Scribe Proctor | Head Knight / Knight Commander | Head Paladin / Paladin Commander |
      | ((shield 5)) Officers | Scribe Scholar | Knight Captain / Knight Lieutenant / Lancer Officer | Star Paladin / Paladin Lord |
      | ((shield 4)) Senior NCO | Scribe Archivist | Knight Sergeant | Senior Paladin |
      | ((shield 3)) NCO | Senior Scribe / Scribe | Master Knight / Senior Knight / Knight | Paladin |
      | ((shield 2)) Entry Rank | Acolyte | Squire | Junior Paladin |
      | ((shield 1)) **Enlisted** / Aspirant / Senior Initiate / Initiate |

      ## The orders

      - **Scribes** keep, study and copy the Brotherhood's knowledge. They run
        research, build the Brotherhood's equipment, maintain the archives and the
        armory, and treat the wounded.
      - **Knights** form the bulk of the Brotherhood's fighting strength. They carry
        its arms into the field and keep their own issued equipment in working order.
      - **Paladins** are the Brotherhood's elite soldiers, trusted with its best
        armor and its hardest tasks. They also keep the Brotherhood's discipline:
        punishment, courts martial and the enforcement of the Codex are theirs.

      ## Authority

      - No order outranks another. A Paladin does not command a Scribe, nor a
        Scribe a Knight, by order alone.
      - Authority comes from rank and from the chain. See {{The Chains That Bind}}.

      ## Promotion

      Promotion is earned through:

      - Merit.
      - Reports of service.
      - Skill and dedication, as observed by superiors.
    `
  },

  /* ---------------------------------------------------------- 12 */
  {
    title: "The Chains That Bind",
    body: `
      The Chains That Bind, known elsewhere in the Brotherhood as the Chain That
      Binds, is among its oldest laws. It governs how orders are given and how
      they are followed.

      ## The law

      - Orders travel down the chain one link at a time. A superior gives orders to
        those directly beneath them.
      - Concerns travel up the chain the same way. Take them to your direct superior,
        not over their head.
      - A lawful order is obeyed, promptly and without public argument.
      - Whoever gives an order is responsible for what comes of it.
      - The law binds upward as well as down. A superior who skips the chain and
        gives orders past their direct subordinates has broken it, and can be
        demoted or stripped of their title for it, whatever their rank.

      ## When the chain is broken

      If your superior is dead, missing or unfit, command passes to the next most
      senior member present. In the field, the ranking member present speaks for
      the Brotherhood.

      ## Unlawful orders

      No one may order a Brother or Sister to break the Codex. If you are given such
      an order, refuse it respectfully and report it up the chain at the first
      opportunity.

      ## The one exception

      The Elder alone may step outside the chain. When no other member of High
      Command is present, the Elder may give orders directly to any member of the
      chapter.
    `
  },

  /* ---------------------------------------------------------- 13 */
  {
    title: "Customs and Address",
    // What this file shows instead while the secret Outcast colours are on:
    // the matching part of the old Eastern Codex. Delete these lines (down to
    // the closing "},") to have the file blacked out there instead.
    outcast: {
      title: "Heraldry and Symbolism",
      body: `
      **SOURCE:** The Eastern Codex, Book V // **ARCHIVE:** Citadel Archive Vault 01-A // **STATUS:** Recovered

      *Symbolic registry entry:* The crimson modification signifies blood shed in
      defense, not conquest.

      ## 5.1 Chapter crest

      The Lyons Chapter crest modifies the traditional Brotherhood insignia.

      | Part | Meaning |
      | Sword | Righteous strength. |
      | Gear | Continuity of knowledge. |
      | Wings | Reach across the wastes. |
      | Crimson field | Blood shed in defense of civilians. |

      ## 5.2 Rank markings

      | Rank | Marking |
      | Knight | Steel gear emblem. |
      | Paladin | Silver-etched winged sword. |
      | Lyons' Pride | Crimson vertical chest stripe. |
      `
    },
    body: `
      A chapter is held together by its habits as much as by its laws; these are ours.

      ## Greeting and salute

      - The salute is the right fist brought to the chest.
      - "Ad Victoriam" is given as a greeting, a farewell and an answer to an order.
        It means "to victory".
      - "Semper Invictus" means "always undefeated". It is the chapter's second
        call, given in victory or as a sign of the chapter's will to succeed
        against all odds.
      - A junior salutes first. A senior returns it.

      ## Forms of address

      - Members are addressed by rank, or by rank and name: "Knight", "Scribe Proctor", "Paladin Commander".
      - The Elder is addressed as "Elder", and never by name alone.
      - Members of equal rank may call each other "Brother" or "Sister".
      - Outsiders are "outsider", "wastelander" or "civilian". They are never "Brother" or "Sister".

      ## The fallen

      - Every member wears holotags. When a Brother or Sister falls, their tags are
        brought home, whatever else has to be left.
      - Their armor and weapons are recovered where it can be done. The technology
        outlives the one who carried it.
      - The names of the fallen are entered in the chapter's record by the Scribes
        and read aloud at each gathering of the chapter.

      ## Bearing

      - Armor and weapons are kept clean and in working order. A neglected weapon
        insults the Scribes who catalogued it.
      - Disputes between members are settled inside the walls, never in front of outsiders.
      - What is said in the bunker stays in the bunker.
    `
  },

  /* ---------------------------------------------------------- 14 */
  {
    title: "The Sanctity of Technology",
    // What this file shows instead while the secret Outcast colours are on:
    // the matching part of the old Eastern Codex. Delete these lines (down to
    // the closing "},") to have the file blacked out there instead.
    outcast: {
      title: "On Technology and Power Armor",
      body: `
      **SOURCE:** The Eastern Codex, Book III, Article I, and Book VI // **ARCHIVE:** Citadel Archive Vault 01-A // **STATUS:** Recovered

      ## 3.1 Article I: On technology

      *Armory directive:* All recovered equipment shall be catalogued within
      twenty-four operational hours. Power armor frames shall undergo inspection
      prior to redeployment.

      - No advanced weapon shall be traded or researched, but it may be loaned under the authority of the Elder and Council after a vote, as long as it goes to people who will assist in preserving humanity.
      - Power armor shall not be abandoned except under catastrophic structural failure.
      - Artificial intelligence research requires Elder approval.
      - Experimental weapons testing must occur outside civilian population zones.
      - Unauthorized tampering with reactor cores is treason.

      **Penalty:** confiscation, rank reduction, exile, or penance.

      > Steel is sacred only when disciplined.

      ## 6.1 T-45d Eastern Pattern

      Primary operational frame. Modifications include:

      - Reinforced knee articulation for rubble terrain.
      - Servo recalibration for extended patrol endurance.
      - External radiation seal reinforcement.

      ## 6.2 T-51b Command Variant

      Issued to senior Paladins and honor guard units. Superior in:

      - Energy dispersion.
      - Radiation resistance.
      - Structural plating integrity.

      Armor abandonment without cause is grounds for tribunal.

      > Armor is inheritance. It carries the memory of every prior wearer.
      `
    },
    section: "Technology",   // heading shown above this file in the directory
    body: `
      **CLASS:** Regulation (IC) // **APPLIES TO:** All members // **STATUS:** In force

      ## What we protect

      - Energy weapons and their components.
      - Power armor and its frames, plates and fusion cores.
      - Pre-war military, medical and scientific equipment.
      - Data: holotapes, terminals, schematics and research notes.
      - Toasters.

      ## A member's duties

      - Maintain your issued equipment. Report damage; do not hide it.
      - Never sell, trade, gift or lend Brotherhood technology to an outsider.
      - Faction armor and branded equipment are never sold, gifted or put on the
        Black Market.
      - Never leave technology behind in the field if it can be carried or destroyed.
      - Hand in anything recovered. It belongs to the Brotherhood, not to its finder.

      ## Who decides

      The Elder decides what counts as restricted technology.

      ## The armory and the archive

      - Held by: the Scribal Quartermasters and the Head Scribe.
      - May issue from them: Knights, Paladins and Scribes, and the ranks above them.

      ## Who may carry what

      | Equipment | Who may use it |
      | Energy weapons | Every member, from the lowest enlisted rank up. The more lethal a weapon, the higher the rank required. |
      | T-45 power armor | Knights, NCOs and above, once deemed worthy of it |
      | T-51b power armor | Paladins and Officers only |

      ## Disposal

      - Only the Elder may order technology destroyed.
      - Brotherhood technology is never traded, sold or lent out, by anyone, for
        any reason.
    `
  },

  /* ---------------------------------------------------------- 15 */
  {
    title: "Tech Mugging",
    body: `
      **CLASS:** Procedure (IC and OOC) // **APPLIES TO:** All members // **STATUS:** In force

      Tech mugging: the confiscation of dangerous technology from outsiders.

      ## How it is done

      - Always approach wastelanders in a neutral or friendly manner. An outsider
        is not an enemy for simply being armed.
      - Confirm what they are carrying before acting. Confiscation is warranted
        only once dangerous technology has been confirmed, not on suspicion.
      - For less critical technology, offer to buy it at a fair price. If the
        owner refuses to sell, that is the end of the matter.
      - Confiscation must be ordered or approved by an NCO or above: a Knight,
        Paladin or Scribe, or any rank over them.
      - Identify yourself and state your demand before any force is used.
      - Take the technology in question and nothing else. Caps, food and personal
        effects are not ours to take.
      - A person who surrenders their technology peacefully is not to be harmed
        and is released at once.
      - Anything of value that is confiscated is logged.

      ## What may be confiscated

      Anything listed in the tech recycler.

      ## What may not

      Anything else.

      ## Server rules for tech mugging (OOC)

      - You must be wearing Brotherhood faction armor.
      - You may take only what is listed in the tech recycler, from the person's
        inventory and bags.
      - Weapons and armor can only be taken if they are unequipped. You cannot make
        someone unequip them, unless the item is branded to the Brotherhood.
      - The server's normal mugging rules apply on top of these.
      - Release the person when you are done. They may not be killed afterwards.
        The one exception is that ghouls and mutants may be killed after being tech mugged.
    `
  },

  /* ---------------------------------------------------------- 16 */
  {
    title: "Abominations",
    // What this file shows instead while the secret Outcast colours are on:
    // the matching part of the old Eastern Codex. Delete these lines (down to
    // the closing "},") to have the file blacked out there instead.
    outcast: {
      title: "On Super Mutants",
      body: `
      **SOURCE:** The Eastern Codex, Book III, Article VI // **ARCHIVE:** Citadel Archive Vault 01-A // **STATUS:** Recovered

      ## 3.6 Article VI: On super mutants

      - Super mutants are declared hostile combatants.
      - No negotiation is authorized.
      - Containment and eradication are lawful objectives.

      > Mutation at scale is extinction in progress.
      `
    },
    section: "Field Operations",   // heading shown above this file in the directory
    body: `
      **CLASS:** Regulation (IC and OOC) // **APPLIES TO:** All members // **STATUS:** In force

      | Kind | Stance |
      | Super mutants | Immediately hostile. |
      | Feral ghouls | Killed on sight. |
      | Non-feral ghouls | Distrusted and unwelcome, and told so. Executed when tech mugged. |
      | Synthetic humans | Distrusted. Destroyed when taken captive. |
      | Psykers | A twisted evolution of humanity through the Forced Evolutionary Virus. Executed swiftly when taken captive. |
      | Mutated wildlife | Killed on sight, dogs excepted. |

      ## Conduct

      - No abomination may be recruited into the Brotherhood.
      - No abomination may be given or allowed to keep Brotherhood technology.
      - Refrain from pleasantries, even with an abomination that seems friendly.

      ## Server rules (OOC)

      - Being hostile in character does not allow killing on sight. Roleplay and
        escalate first, as the Rules of Engagement require.
      - Only what the server marks as kill-on-sight, such as feral ghouls and
        monsters, may be attacked without that.
      - A psyker may only be perma-killed with evidence that they used their power.
    `
  },

  /* ---------------------------------------------------------- 17 */
  {
    title: "Foreign Policy",
    // What this file shows instead while the secret Outcast colours are on:
    // the matching part of the old Eastern Codex. Delete these lines (down to
    // the closing "},") to have the file blacked out there instead.
    outcast: {
      title: "On Civilians, Raiders and the Enclave",
      body: `
      **SOURCE:** The Eastern Codex, Book III, Articles IV, V and VII, and Book X // **ARCHIVE:** Citadel Archive Vault 01-A // **STATUS:** Recovered

      ## 3.4 Article IV: On civilian engagement

      *Strategic doctrine expansion:* Civilian stabilization reduces raider
      recruitment, limits mutant territorial expansion, and strengthens regional
      supply sustainability.

      - Settlements under super mutant or raider threat may request Brotherhood aid.
      - Aid shall be granted when strategically viable.
      - Civilian governance remains civilian; the Brotherhood shall not rule settlements.
      - Clean water and infrastructure is classified as strategic humanitarian technology.

      This article codifies the defense of Project Purity.

      > Water is not mercy. It is a strategy.

      ## 3.5 Article V: On raiders and tribals

      - Raiders, cannibals, and other lost souls are declared hostile combatants.
      - Tribals are to be dealt with on an individual basis, determined by their actions, beliefs, and aggressiveness.

      *Threat assessment note:* Hostility classification is operational, not
      emotional.

      ## 3.7 Article VII: On Enclave remnants

      - Former federal continuity elements that misuse advanced technology constitute high-priority threats.
      - Capture of energy weapons is mandatory.
      - Recovery of power armor frames takes precedence over pursuit when battlefield conditions demand choice.
      - Only under extreme conditions may negotiations be held, and a Council vote must unanimously agree.

      > Technology in the hands of tyranny is a multiplier of catastrophe.

      ## Book X: Strategic infrastructure

      Water purification is designated as a force multiplier. Power grid
      stabilization increases settlement survivability, reducing long-term
      mutant recruitment vectors.

      *Logistics commentary:* Infrastructure equals survivability. Survivability
      equals stability. Stability equals long-term preservation. Stability is
      strategic.
      `
    },
    body: `
      **CLASS:** Regulation (IC and OOC) // **APPLIES TO:** All members // **STATUS:** In force

      ## Standing with other factions

      | Faction | Standing | Notes |
      | New California Republic | Hostile | Core faction. A ceasefire is possible only in extreme circumstances. |
      | Caesar's Legion | Hostile | Core faction. A ceasefire is possible only in extreme circumstances. |
      | Enclave Remnants | Hostile | Core faction. A ceasefire is possible only in extreme circumstances. |
      | Unity Remnants | Hostile | Super mutants and those who make them. See the file on Abominations. |
      | Fiends | Hostile | Raiders ruled by post-war chems. |
      | Chimera | Hostile | Bioterrorists. |

      (OOC) The server requires the four core factions to be hostile to one another.
      Standing with every other faction is decided by High Command and recorded
      here as it changes.

      ## Dealing with outsiders

      - Be civil. Hostility without cause makes enemies the Brotherhood does not need.
      - Only Officers may discuss relations with other factions.
      - Only High Command may make deals on the Brotherhood's behalf.
      - Outsiders are not brought onto Brotherhood ground unless they are already
        an ally or are accompanied by an Officer.
      - Nothing about the Brotherhood's numbers, stores or defences is shared with outsiders.
      - Threats and warnings are given face to face, never over the open radio.
    `
  },

  /* ---------------------------------------------------------- 18 */
  {
    title: "Rules of Engagement",
    // What this file shows instead while the secret Outcast colours are on:
    // the matching part of the old Eastern Codex. Delete these lines (down to
    // the closing "},") to have the file blacked out there instead.
    outcast: {
      title: "Battlefield Doctrine",
      body: `
      **SOURCE:** The Eastern Codex, Book IX // **ARCHIVE:** Citadel Archive Vault 01-A // **STATUS:** Recovered

      ## 9.1 Urban engagement

      - Maintain vertical dominance.
      - Secure rooftops before street advancement.
      - Avoid prolonged firefights in open plazas.

      ## 9.2 Civilian extraction

      - Two-Knight escort minimum.
      - Suppressive Paladin overwatch.
      - Evacuation corridors pre-cleared.

      *Operational manual entry:* Urban warfare favors elevation, crossfire, and
      controlled advance.
      `
    },
    body: `
      **CLASS:** Regulation (IC and OOC) // **APPLIES TO:** All members // **STATUS:** In force

      ## Rules of engagement

      - Fire only if you are fired upon, or on the order of an NCO or above.
      - Creatures the server marks as kill-on-sight are the exception.
      - Feral ghouls and mutated wildlife are killed on sight, dogs excepted.
      - Super mutants are immediately hostile. Non-feral ghouls, synths and
        psykers are distrusted. See {{Abominations}}.
      - (OOC) Being hostile in character does not allow killing on sight.
        Roleplay and escalate first, as the server rules require.

      ## Patrols

      - A patrol needs two or three members.
      - It is led by a senior enlisted member, with an NCO's supervision or approval.
      - (OOC) The more of you there are, the less likely the group is to be put
        under FearRP.

      ## Meeting outsiders

      - Approach wastelanders in a neutral or friendly manner.
      - Confiscation follows the procedure in {{Tech Mugging}}.
      - Only Officers may discuss relations with other factions. See {{Foreign Policy}}.
    `
  },

  /* ---------------------------------------------------------- 19 */
  {
    title: "Capture Protocol",
    body: `
      **CLASS:** Regulation (IC and OOC) // **APPLIES TO:** All members // **STATUS:** In force

      Enemies will capture you to learn what you know and to steal faction gear.

      ## What you do

      - Do not give your captors your name (F3).
      - Do not speak to your captors.
      - Do not touch your inventory while you are cuffed or captured.
      - If someone demands your Brotherhood armor or branded weapons, the answer is no.
      - Losing your armor or your designated weapons is a Capital offence.

      ## What your captors cannot do (OOC)

      - Equipped items, weapons and armor cannot be forced off you or out of
        your stash.
      - The exception is another faction's own armor. If you hold it, that
        faction may stash-check you and take it back.
      - Captors cannot make you break faction ideology, even under FearRP. That
        includes betraying the faction or handing over information or gear.
    `
  },

  /* ---------------------------------------------------------- 20 */
  {
    title: "Chems and Prescriptions",
    // What this file shows instead while the secret Outcast colours are on:
    // the matching part of the old Eastern Codex. Delete these lines (down to
    // the closing "},") to have the file blacked out there instead.
    outcast: {
      title: "On Chemical Usage",
      body: `
      **SOURCE:** The Eastern Codex, Book III, Article III // **ARCHIVE:** Citadel Archive Vault 01-A // **STATUS:** Recovered

      ## 3.3 Article III: On chemical usage

      *Medical Corps regulation:* Combat efficiency shall not compromise
      long-term operational integrity.

      1. Authorized chemicals may be used for combat purposes only.
      2. Illegal chemicals must be approved by the Council via vote per individual, and the user must be subject to regular chemical tests by Paladins for addictions.
      3. Addictions are not allowed and are punishable if found. Should you get addicted, seek immediate medical assistance to avoid punishment.
      4. Alcohol is strictly forbidden unless off duty. Paladins are forbidden from alcohol.
      5. Natural plants that have side effects, like barrel cactus, are forbidden.

      ## Authorized chemicals

      - Stimpaks
      - Healing Powder
      - Super Stimpaks
      - Med-X
      - Buffout
      - Psycho
      - Mentats
      - RadAway
      - Rad-X
      - Addictol

      > A compromised Knight endangers more than himself.
      `
    },
    section: "Discipline",   // heading shown above this file in the directory
    body: `
      **CLASS:** Regulation (IC) // **APPLIES TO:** All members // **STATUS:** In force

      ## The rule

      - Every pre-war chem is permitted.
      - Every post-war chem is forbidden.

      ## General rules

      - Recreational chem use is forbidden, whatever the chem.
      - Medical chems are used as treatment, under the direction of a Scribe where
        one is available.
      - Addiction is to be reported and treated. Hiding it is the offence.

      ## Permitted: pre-war chems

      | Chem | Use | Condition |
      | Stimpak / Super stimpak | Healing | None |
      | Med-X | Pain relief | None |
      | Rad-X | Radiation resistance | None |
      | RadAway | Radiation treatment | None |
      | Addictol / Fixer | Treating addiction | None |
      | Mentats | Focus and study | None |
      | Calmex | Steady hands | None |
      | Steady | Marksmanship | None |
      | Overdrive | Combat | None |
      | X-Cell | Combat | None |
      | Psycho | Combat | Prescription only |
      | Buffout | Combat | Prescription only |
      | Daytripper | Crafting and looting | Prescription only |

      ## Prescriptions

      Psycho, Buffout and Daytripper are highly addictive, and are controlled
      for that reason. A prescription is a permission slip: one member, one
      controlled chem, one stated purpose.

      | Chem | May be prescribed for |
      | Daytripper | Crafting and looting |
      | Psycho | Combat |
      | Buffout | Combat |

      - No member may carry or use a controlled chem without a prescription.
      - Only a Senior Scribe or above may write a prescription.
      - Every prescription is recorded in the Scribes' dedicated prescriptions
        channel, so that any superior can check it.
      - Using a chem without a prescription, or outside it, is treated as
        misuse of chems.
      - A Scribe who prescribes carelessly answers for the result.

      ## Forbidden: post-war chems

      | Chem | Why |
      | Jet | Post-war. Cooked from brahmin waste. |
      | Ultrajet / Jet Fuel / Psychojet / Buffjet / Dixon's Jet | Jet variants. |
      | Turbo | Made from Jet. |
      | Rebound / Rocket | Made from Jet. |
      | Slasher | A raider mixture. |
      | Hydra | A tribal remedy. |
      | Healing powder / Bitter drink / other tribal remedies | Tribal medicine, untested and unrecorded. |
      | Any home-made or custom chem | Unknown contents. |

      - No member may carry, use, buy or sell a post-war chem.
      - Any found in the field is handed to a Scribe.
    `
  },

  /* ---------------------------------------------------------- 21 */
  {
    title: "Alcohol and Gambling",
    // What this file shows instead while the secret Outcast colours are on:
    // the matching part of the old Eastern Codex. Delete these lines (down to
    // the closing "},") to have the file blacked out there instead.
    outcast: {
      title: "On Gambling",
      body: `
      **SOURCE:** The Eastern Codex, Book III, Article II // **ARCHIVE:** Citadel Archive Vault 01-A // **STATUS:** Recovered

      ## 3.2 Article II: On gambling

      Off-duty gambling regulations:

      - Gambling is permitted as long as you do not become addicted, nor spend an exorbitant amount of funds in a short sitting.
      - 10k in one sitting is too much.
      - 30k over a few days' time is too much.
      - Some exceptions can be made should you have donated a large sum of caps recently. A large sum is 100k.

      Alcohol is covered under Article III: it is strictly forbidden unless off
      duty, and Paladins are forbidden from it entirely.
      `
    },
    body: `
      **CLASS:** Regulation (IC) // **APPLIES TO:** All members // **STATUS:** In force

      ## Alcohol

      - No member may drink while on duty.
      - Off duty, members below Officer rank may drink in moderation.
      - Officers and above, and all Paladins of any rank, are prohibited from
        drinking alcohol at all, on duty or off.

      ## Gambling

      Gambling is allowed only with approval.

      - You must hold written permission from an Officer or the High Command of
        your own caste before you gamble.
      - Permission is a pass that lasts one day.
      - You may lose no more than 10,000 caps on a single pass.
      - You must report your finances before you gamble and again afterwards.
        Failing to make either report earns a reprimand and a ban from gambling.
      - If you are found to have deceived an officer about your finances, or you
        are judged to be addicted to or obsessed with the pastime, you will be
        investigated and banned from gambling.
      - Brotherhood equipment and technology are never to be used as a stake.
    `
  },

  /* ---------------------------------------------------------- 22 */
  {
    title: "Judgement and Penance",
    // What this file shows instead while the secret Outcast colours are on:
    // the matching part of the old Eastern Codex. Delete these lines (down to
    // the closing "},") to have the file blacked out there instead.
    outcast: {
      title: "Tribunals and Discipline",
      body: `
      **SOURCE:** The Eastern Codex, Book VIII // **ARCHIVE:** Citadel Archive Vault 01-A // **STATUS:** Recovered

      ## 8.1 Tribunal structure

      - Presided over by the Council.
      - Scribe recorder present.
      - The accused may present defense.

      ## Punishments

      - Reassignment to hazardous patrol.
      - Assignment to Internal Security (sandbag RP).
      - Rank demotion.
      - Exile.
      - Armor revocation (rare, severe).
      - Penance.

      The High Council must agree upon the final punishment for serious matters
      in a 50/50 vote. Should it be split, the vote goes to Council members.
      Paladins have the right to hand out field punishments should they be
      necessary, or should the matter be an inconvenience to bring to the
      Council.

      Execution is reserved for treason involving technological sabotage,
      betrayal, or threat of defection or mutiny.

      *Judicial enforcement notice:* Justice must be visible. Discipline must be
      consistent.
      `
    },
    body: `
      **CLASS:** Regulation (IC and OOC) // **APPLIES TO:** All members // **STATUS:** In force

      ## Who judges

      Judgement is passed by Paladins, Officers, High Command and the Elder.

      ## The three tiers

      Every offence falls into one of three tiers: Minor, Major or Capital.

      ## Minor offences

      - Disorderly conduct.
      - Problematic behaviour.
      - Giving false information.
      - Meddling with an allied faction in a way that does no real harm.
      - (OOC) Minging.

      Penance: a reprimand, a one-on-one talk, retraining, or a roleplay punishment.

      ## Major offences

      - Meddling with an ally to a moderate degree.
      - Disobeying The Chains That Bind.
      - Refusing to brand energy weapons.
      - Failing to report recovered technology.
      - Hoarding technology.
      - Misuse of chems.
      - Failing to abide by the gambling policy.
      - Speaking out against the Codex.
      - Discussing relations without authorisation.
      - Mugging outsiders.
      - Taking human heads.
      - Giving a known abomination Brotherhood citizenship.
      - Interfering with Paladin duties.
      - Tribalism.

      Penance: a court martial, then penance.

      ## Capital offences

      - Betrayal.
      - Mutiny.
      - Defection.
      - Damaging relations.
      - Leaking research.
      - Leaking gear.
      - Mugging a fellow member of the Brotherhood.
      - Recruiting an abomination.
      - Cannibalism, or other extreme acts of tribalism.
      - Repeated counts of human dismemberment or head-taking.
      - Selling out your Brothers and Sisters, including selling information.
      - Espionage.
      - Unapproved spying on other forces in the wastes.
      - Interfering with clandestine Paladin operations. (Cover-up PK.)
      - (OOC) Extreme minging, racism, sexism and the like. We do not want you here.
      - (OOC) Metagaming.

      More will be laid out by High Command.

      Penance: **[REDACTED]**

      ## The right to be heard

      Any member accused of a Minor or Major offence may speak in their own
      defence before judgement is passed.

      ## Exile

      An exile leaves with nothing that belongs to the Brotherhood. Their name is
      struck from the rolls.

      ## Server rules (OOC)

      - An execution is a perma-kill. It needs a valid PK reason under the server
        rules and a staff member to approve it.
      - Removing a character from the server entirely (a CK) needs Management approval.
      - Taking faction equipment back from a discharged member needs a reason that staff approve.
    `
  },

  /* ---------------------------------------------------------- honours
     The medals. The short file is in the directory; the full roll is the
     hidden file after it, opened from the link. Both are marked DRAFT until
     High Command signs them off: delete the two stamp lines to clear that.
     To remove the medals altogether, delete both blocks.                  */
  {
    title: "Medals and Honours",
    section: "Honours",   // heading shown above this file in the directory
    stamp: "DRAFT",
    body: `
      **CLASS:** Regulation (IC and OOC) // **APPLIES TO:** All members // **STATUS:** Draft, awaiting High Command

      ## In brief

      - **Two kinds:** senior awards and standard awards.
      - **Who may award:** Officers and above give the standard awards. Senior
        awards are decided by the High Council, or by the body named against
        the award.
      - **Who may receive:** members of the Brotherhood only. No award is ever
        given to an outsider.
      - **Wearing them:** senior awards may be worn (PAC3) on the upper left
        chest of combat armor and power armor.
      - **Tiers:** every medal comes in Bronze, Silver, Gold and Platinum. A
        higher tier replaces the one below it.
      - **Proof:** every award is logged with its proof. No proof, no medal.
      - **The Codex comes first:** nothing done in breach of the Codex or of the
        server rules counts toward a medal. A kill outside the Rules of
        Engagement, or a confiscation outside the Tech Mugging procedure, earns
        nothing but a hearing.

      ## The roll

      Every medal, what it is given for and the proof it needs:

      {{Medal Roll}}
    `
  },

  /* ---------------------------------------------------------- hidden */
  {
    title: "Medal Roll",
    hidden: true,                   // not shown in the directory
    parent: "Medals and Honours",   // the file it is opened from, and goes back to
    stamp: "DRAFT",
    body: `
      **CLASS:** Roster // **APPLIES TO:** All members // **STATUS:** Draft, awaiting High Command

      Every medal comes in four tiers: Bronze, Silver, Gold and Platinum. The last
      column gives what each tier takes, in that order. Proof is given out of
      character: screenshots, clips or the named log.

      ## Senior awards

      Decided by the High Council unless another body is named. Each further award raises the tier.

      | Medal | Awarded for | Bronze / Silver / Gold / Platinum |
      | Hero of the Brotherhood | Heroism far beyond the call of duty. The highest award the chapter gives, by the unanimous assent of the officer corps. The holder may carry the title in their name, and may wear the award as a lanyard. | 1 / 2 / 3 / 4 awards |
      | Medal of Maxson | The highest individual achievement short of Hero. Given to those who stand for everything the chapter is meant to be, on the nomination of the High Council. | 1 / 2 / 3 / 4 awards |
      | Elder's Seal | Complete loyalty to the chapter and service that has made a name among Brothers and Sisters. Given by the Elder alone. The High Council holds Gold by right, the Elder Platinum. | 1 / 2 / 3 / 4 awards |
      | The Steel Wing | Leadership that proved decisive in a time of need, such as a war. Given to the heads of the orders, or to anyone who took the lead when it counted. | 1 / 2 / 3 / 4 awards |
      | Medal of Bonds | A great contribution of the mind to the chapter's work: the recovery, study and safekeeping of technology. Open to officers and researchers alike. | 1 / 2 / 3 / 4 awards |
      | The Obitus | Sacrifice in the Brotherhood's name, or survival against critical odds. Platinum is given after death, without a vote. | 1 survival / 2 survivals / 3 survivals / The ultimate sacrifice |
      | Paragon of Steel | The chapter's greatest performer of the month before, by majority of the High Council. | 1 / 3 / 6 / 12 months won |

      ## Standard awards

      Given by Officers and above. Where no count is given, each further award raises the tier.

      | Medal | Awarded for | Bronze / Silver / Gold / Platinum |
      | Medal of the Chain | Great effort in assigned duties, beyond what is expected. | 1 / 2 / 3 / 4 awards |
      | Medal of Brothers | A member of any order who leads flag-ups, helps the other orders, recruits and sets the standard. | 1 / 2 / 3 / 4 awards |
      | Iron Veteran | Long service to the chapter. (OOC) Sustained activity counts. | 1 / 3 / 6 / 12 months of service |
      | Medal of the Codex | Conduct in line with the Codex, with no infractions on record. | 1 / 3 / 6 / 12 months clean |
      | Medal of Rust | Exceptional care for the lives of chapter mates: skill as a medic, or saving the life of a Brother or Sister. | 1 / 5 / 15 / 30 lives saved |
      | The Ad Victoriam | Taking part in a war the Brotherhood won. | 1 / 2 / 3 / 5 wars won |
      | The Steel Tithe | Adding greatly to the chapter's income by lawful means. | On performance |

      ## The orders

      | Medal | Awarded for | Bronze / Silver / Gold / Platinum |
      | Medal of Knighthood | Rank reached among the Knights. | Knight / Knight Sergeant / Officer / High Council |
      | Steel Guardian | Rank reached among the Paladins. | Junior Paladin / Senior Paladin / Officer / High Council |
      | Knowledge Bearer | Rank reached among the Scribes. | Scribe / Scribe Archivist / Officer / High Council |
      | The Scribe's Quill | Research projects assisted or completed. Gold and Platinum also need research perks, and Platinum a full tier 4 project. | 1 / 3 / 5 / 10 projects |

      ## Service to the chapter

      | Medal | Awarded for | Bronze / Silver / Gold / Platinum |
      | Medal of the Oath | Recruits brought into the Utah Chapter, each answered for through their first two weeks. Proof: induction logs. | 5 / 10 / 20 / 40 recruits |
      | The Anvil | Trainings hosted. Proof: a report with screenshots for each. | 5 / 10 / 20 / 40 trainings |
      | The Iron Bond | Flag-ups called with six or more members. Patrol pings do not count. Proof: flag-up logs. | 5 / 10 / 20 / 40 flag-ups |
      | Standard Bearer | Named operations hosted. Proof: operation logs. | 3 / 10 / 20 / 40 operations |
      | Lancer's Wings | Lancer certification, then sorties flown for the chapter. Proof: certification and flight logs. | Certified / 10 sorties / 25 sorties / 50 sorties |
      | The Armorer's Gift | Personal weapons given to Brothers and Sisters, for good. Proof: a log of each gift. | 5 / 10 / 20 / 40 weapons |

      ## Technology

      | Medal | Awarded for | Bronze / Silver / Gold / Platinum |
      | Medal of Reclamation | Stolen Brotherhood armor or equipment recovered and handed in to High Command. | 1 / 3 / 5 / 10 hand-ins |
      | Machine Rite | Robots reprogrammed and inducted into the Brotherhood's systems. Proof: induction logs. | 1 / 3 / 5 / 10 robots |
      | Rite of Repair | Full repairs of your own power armor and weapon, carried out in roleplay. Proof: four screenshots of each. | 1 / 3 / 5 / 10 repairs |
      | Spoils of War | Enemy faction armor or equipment taken and handed in to High Command. | 1 / 3 / 5 / 10 hand-ins |

      ## The field

      Kills count only in raids, wars and engagements lawful under the Rules of Engagement. Proof: a tally or screenshots.

      | Medal | Awarded for | Bronze / Silver / Gold / Platinum |
      | The Judge | Ten kills in a single raid, with no more than five deaths. | 1 / 3 / 5 / 10 times |
      | The Jury | Twenty kills in a single raid, with no more than eight deaths. | 1 / 3 / 5 / 10 times |
      | The Executioner | Thirty kills in a single raid, with no more than ten deaths. | 1 / 3 / 5 / 10 times |
      | Commander's Bane | Enemy faction leaders killed in raids. | 1 / 3 / 5 / 10 leaders |
      | Flesh and Steel | Ten kills in a single raid fought without power armor. | 1 / 3 / 5 / 10 times |
      | Bane of the Bull | Winning a raid against Caesar's Legion with over ten kills of your own. | 1 / 3 / 5 / 10 raids |
      | Breaker of the Bear | Winning a raid against the New California Republic with over ten kills of your own. | 1 / 3 / 5 / 10 raids |
      | Remnant Breaker | Winning a raid against the Enclave Remnants with over ten kills of your own. | 1 / 3 / 5 / 10 raids |
      | Fiend's Bane | Winning a raid against the Fiends with over ten kills of your own. | 1 / 3 / 5 / 10 raids |
      | The Cleansing Flame | Winning a raid against the Unity Remnants with over ten kills of your own. | 1 / 3 / 5 / 10 raids |
      | Breaker of Steel | Power-armored enemies killed. Salvaged armor counts. | 20 / 50 / 100 / 200 |

      ## Under duress

      | Medal | Awarded for | Bronze / Silver / Gold / Platinum |
      | Steel Nerves | Holding to the Capture Protocol under enemy capture or torture, and getting out. Proof: a screenshot of the escape. | 1 / 3 / 5 / 10 times |
      | The Golden Shield | Freeing a restrained Brother, Sister or ally from their captors. Proof: a screenshot of the rescue. | 1 / 3 / 5 / 10 rescues |
      | The Inquisitor's Mark | Captured members of enemy factions interrogated, with what they knew brought back. Proof: a screenshot of each captive and a report. | 5 / 10 / 20 / 40 captives |
      | Iron Assassin | Sanctioned executions (PK) of enemy faction members carried out. Proof: PK logs. | 1 / 5 / 10 / 20 executions |

      ## The retired

      | Medal | Awarded for | Bronze / Silver / Gold / Platinum |
      | The Sheathed Sword | The rank a member retired at. | Senior NCO / Officer / High Council / Elder |

      ## Lost Hills missions

      | Medal | Awarded for | Bronze / Silver / Gold / Platinum |
      | The Lost Hills Star | Missions for Lost Hills completed. The first three were set on 2/5/2276, 2/18/2276 and 3/11/2276, and were known as the Ghost of California, the Detective and the Assassin. | 1 / 2 / 3 / 4 missions |

      ## Off duty (OOC)

      All in good fun. None of these count toward promotion.

      | Medal | Awarded for | Bronze / Silver / Gold / Platinum |
      | See You on the Forums | Winning a staff sit. | 1 / 3 / 5 / 10 sits won |
      | CLIPPED! | Clipping something worth watching. | 1 / 5 / 15 / 30 clips |
      | Artist | Making a cool PAC3 or a cool drawing. | 1 / 3 / 5 / 10 pieces |
      | L Taker | Getting banned. | 1 / 2 / 3 / 4 bans |
    `
  },

  /* ---------------------------------------------------------- terminal records
     The scribes' notes on this terminal itself. The hints for the hidden
     extras live here.                                                      */
  {
    title: "Maintenance Log",
    section: "Terminal Records",   // heading shown above this file in the directory
    body: `
      **CLASS:** Unit record // **KEPT BY:** Order of the Scribes // **STATUS:** Open

      Notes, faults and findings logged against this terminal.

      - *Scribe's note:* this unit still answers the chapter's salute. Give SEARCH the
        first half and it will return the second.
      - *Scribe's note:* recreational holotape programs were found installed on this
        unit and ordered purged. The purge was never logged as complete. They no longer
        appear in the directory, though SEARCH may still answer to their old name.
        High scores logged by Initiates during duty hours have been noted.
      - *Fault report 10-10:* output stage. Does not reproduce under ordinary use, only
        when the stage is worked hard. Stray signal logged, source not in the inventory.
        No action taken.
      - *Disciplinary note:* unauthorised images found stored on this unit for private,
        non-duty use. Subject matter: Assaultron chassis. The file traces to the top of
        the Knights. He has been called on by rank four times to explain and has not.
      - *Scr%be's n#te:* [REDACTED] reports the seal on th!s unit is not [REDACTED].
        A [REDACTED] st//ds at the f##t of [REDACTED]; str%ck [REDACTED] t!mes
        bef0re the gl@ss g#ve. //// ENTRY CORRUPTED //// [REDACTED] tr&e [REDACTED]////
    `
  },

  /* ------------------------------------------- hidden: Outcast colours only
     This file shows in the directory only while the secret Outcast colours
     are on. To remove it, delete this whole block.                        */
  {
    title: "The Hidden Valley Proclamation",
    hidden: true,
    outcastOnly: true,       // listed only in the Outcast colours
    plain: true,             // its words are left exactly as written
    clearance: "OUTCAST",
    stamp: "PROCLAIMED",
    body: `
      **CLASS:** Public declaration // **PLACE:** Hidden Valley, the Mojave // **STATUS:** Proclaimed

      What follows is the declaration that opened the last Outcast civil war,
      set down word for word as it was spoken at Hidden Valley.

      ## The proclamation

      Hear this, denizens of the Wastes and defenders of true honor:

      By our witness and by the unbroken truth of ancient oaths, the Paladins of
      BOS, the False Lyons Paladins, and the traitor known as Cassius now stand
      indicted in the court of conscience.

      They have abandoned the ancient Codex: the sacred code that once bound
      warriors to honor, duty, and the defense of the weak. They have twisted its
      words into excuses for self-interest and arrogance, forsaking its spirit for
      their own pride. In doing so, they have torn asunder the very principles
      they claimed to uphold. Their betrayal is not subtle; it is plain for all
      who still believe in justice to see.

      More damning still is the blood on their hands. The murder of Minister Bob,
      a humble servant of peace and protector of the innocent, rests squarely upon
      their consciences. Let it be declared that his fall was not the whim of
      fate, but the direct consequence of their cruelty, their disregard for life,
      and their broken vows. This blood will stain their armor and mark them as
      oathbreakers for all ages.

      To the Paladins of BOS who still hold a sliver of truth in your hearts:
      repent, or be remembered as the betrayers of your own legacy.

      To the False Lyons Paladins and Cassius: you have chosen your path, and
      history will not forget that you betrayed your code, shattered your honor,
      and have murder on your souls.

      Let every voice across the Wastes carry this announcement; let it echo from
      ruined vaults to shattered citadels:

      **Their betrayal is known. Their guilt is proclaimed. And justice shall be relentless.**

      *Signed, Chapter Master Maxson Black, of the Brotherhood Outcasts*

      ## The Three Days' War

      The proclamation named three parties: the Paladins of the Brotherhood, the
      False Lyons Paladins, and the traitor Cassius. It laid two charges against
      them: that they had abandoned the Codex they claimed to keep, and that
      Minister Bob had died by their hands.

      The Codex in question was the Eastern Codex of the Lyons Chapter, which
      Maxson Black had himself set down as Chapter Advisor, under the authority
      of Elder Jameson Longsworth. What survives of it is kept in this
      terminal, in place of the chapter records it has overwritten.

      The Outcasts did not wait long for an answer. Under Chapter Master Maxson Black
      they took the field at Hidden Valley, and three days later the war was over; the Outcasts had won it.

      Minister Bob is honoured among the Outcasts to this day, which is why his
      name now stands in these records where another name once stood.

      ## Word from Lost Hills

      When the Outcasts broke with the corrupted Paladins, one transmission came
      through from the west. Most of it was lost to static. What was caught is
      logged here as it was received.

      > This... is... zzzttt... of the Lost Hills... zzzttt... zzzttt...
      > We... zzzttt... with you.
      > Do what... zzzttt... be done.

      The Outcasts took it for what it plainly was: Lost Hills stood with them.

      ## The Original Sons

      These are the founders, the first to stand together under the Outcast
      banner. Their names are etched here so that no purge, no overwrite and no
      Elder's seal can strike them from the record.

      - Chapter Master Maxson Black
      - Protector Jameson Longsworth
      - Specialist Corvian Mechanicus
      - Specialist Jain Sulyvahn
      - Defender James Bill
      - Defender Nath II
      - Defender Tex Crotchson
      - Defender Krognakle Smarkov
      - Defender Jubs Grime

      *Semper Invicta.*
    `
  },

];
