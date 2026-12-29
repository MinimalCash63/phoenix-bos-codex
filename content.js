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
  title:          "CODEX",
  motto:          "Honour Arthur Maxson. Preserve his teachings. Uphold the Codex. Serve the Brotherhood.",
  credits:        "By Decree of Elder Titus\nCredited to Proctor Greyson Creed & Sentinel Maxson Black",
  footerRight:    "Scribe Archive // Read Only",    // bottom right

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
    title: "How to Read This Terminal",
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
    title: "Introduction",
    body: `
      This is the Codex of the Utah Chapter of the Brotherhood of Steel. It sets out
      who we are, what we believe, how we are organised and what is expected of
      every Brother and Sister who wears our colours.

      ## Who we are

      The Utah Chapter is not a new arrival. It has held its ground here for
      generations, and it has kept to the Brotherhood as Roger Maxson founded it:
      a closed order of soldiers and scholars, sworn to gather the technology of
      the old world and keep it out of hands that cannot be trusted with it.

      ## Enforcers, not saviours

      Some chapters have set the mission aside to play protector to the wasteland.
      Utah has not. We are not here to govern outsiders, feed them or fight their
      wars. We are here to see that the weapons which ended the old world are never
      turned loose on what is left of it.

      That makes us enforcers. Where dangerous technology is found, we take custody
      of it. Where it is being misused, we put a stop to it. Outsiders who keep to
      their own business have nothing to fear from us, and nothing to expect from
      us either. If they are better off for our being here, that is a consequence
      of the mission and no part of it.

      ## The Codex

      Every member, from the newest Initiate to the Elder, is bound by this
      document. Not knowing what it says is no defence for breaking it. It may be
      amended by the Elder, and amendments take effect when they are recorded here.
    `
  },

  /* ---------------------------------------------------------- 03 */
  {
    title: "History of the Brotherhood",
    body: `
      ## Mariposa

      The Brotherhood began with a mutiny. In October 2077, soldiers of the United
      States Army guarding the Mariposa Military Base in California learned what the
      scientists there were doing: testing the Forced Evolutionary Virus on military
      prisoners. Captain Roger Maxson took command of the base. The scientists were
      questioned and executed, and on the 20th of October Maxson went on the
      radio and declared his unit in full desertion from the Army.

      Three days later the bombs fell, and there was no government left to desert from.

      ## The Exodus

      Maxson led the soldiers and their families out of Mariposa and across the
      ruined country to the bunker at Lost Hills. Many did not survive the march,
      Maxson's own wife among them. Those who did became the first of the
      Brotherhood of Steel.

      ## The founding

      Maxson gave his people a purpose that would outlast him. They would gather
      the technology of the old world and guard it, so that the mistakes that ended
      that world could not be made again. From him came the orders of Scribes,
      Knights and Paladins, the rule of the Elders, and the first words of the
      Codex. He died in 2135, and his line led the Brotherhood after him.

      ## The chapters

      In the generations since, expeditions have carried the Brotherhood far from
      Lost Hills. Some returned. Others put down roots and became chapters in their
      own right, each shaped by the land it found itself in.

      Not all of them kept to the founder's path. In the east, Elder Lyons turned
      his chapter to defending the people of the Capital Wasteland, and those who
      would not follow him left as the Outcasts to carry on recovering technology.
      In the west, the Mojave chapter was all but broken in open war with the New
      California Republic.

      ## Arthur Maxson

      Arthur Maxson, born in 2267, is the last of the founder's line. He was made
      Elder of the eastern chapter in 2283, at sixteen, the youngest the
      Brotherhood has had. He brought the Outcasts back into the fold, turned his
      chapter back to the recovery of technology, and restored contact with the
      Elders of the west.

      That is why this chapter honours him. He showed that a chapter which had
      drifted could be brought back to the mission.

      ## The road east

      Roger Maxson did not mean the Brotherhood to stay behind one door. In his
      own lifetime he sent teams east from Lost Hills to learn what was left of
      the country, and claimed shelters along the way to stage them from. The
      Utah Chapter traces its line to those first expeditions. Its founders
      carried his orders as he gave them, and the chapter has never had cause to
      rewrite them.

      ## Cut off

      For generations the chapter answered to Lost Hills. Then the Brotherhood in
      the west went to war with the New California Republic over who should hold
      the old world's technology. It won its early battles and lost the war, and
      retreated behind its bunker doors. In 2276 the Mojave chapter lost more
      than half its Knights and Paladins at HELIOS One. The road west closed.

      The chapter has no long-range communications array, and with the road shut
      it had no other way to reach Lost Hills. Its founders came east as a small
      expedition with short-range field radios, and the mountains between Utah
      and California swallow those signals whole. The pre-war relay stations
      that might have carried them further were stripped or burned out long ago.

      The chapter has never built an array of its own, and that is by choice. A
      signal strong enough to reach Lost Hills would also tell the Republic, the
      Legion and every tribe in Utah exactly where the bunker is, and what is
      kept inside it. New Canaan showed what follows when that is known.

      So for years Utah stood on its own.
      Only recently has contact begun again, and only by courier: word is carried
      west by vertibird and by ground transport, and the answers come back the
      same way.

      ## The land we hold

      Utah was hit less hard than most. Zion Canyon came through the Great War
      nearly untouched. Salt Lake City did not, and its ruins are no place for
      the careless. The old Interstate 80 belongs to the tribe that took its name
      from it, the 80s, and lesser tribes hold the country around them.

      ## New Canaan

      For years the nearest thing to civilisation here was New Canaan, a
      settlement of the faithful built in the ruins of Ogden, by the Great Salt
      Lake. In 2281 the White Legs burned it to the ground. They did not do it
      with spears. An agent of Caesar's Legion had led them to pre-war armories
      and taught them to use what was inside.

      The chapter has not forgotten New Canaan. One store of old-world weapons,
      opened by the wrong hands, was enough to end a city. Keeping that from
      happening again is why we are here.
    `
  },

  /* ---------------------------------------------------------- 04 */
  {
    title: "Recruitment",
    body: `
      The Brotherhood may take in outsiders who prove themselves worthy. It is not
      done lightly, and the recruiter answers for the people they bring in.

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
      This is the procedure a recruiter follows when bringing a new member into
      the Utah Chapter. Work through it in order.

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

      The full chart is in {{Divisions and Ranks}}.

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
        need a prescription from a Senior Scribe or above. See {{Chems}} and
        {{Scribal Prescriptions}}.
      - **Duty.** No disobedience and no dereliction of duty.
      - **Loyalty.** No association with hostile groups or people.
      - **Voice.** (OOC) All members must be in voice chat while on duty.
      - **Alcohol.** None on duty. Officers and above, and all Paladins, do not
        drink at all.
      - **Gambling.** Only with a written one-day pass from an Officer or the
        High Command of your caste, with a limit of 10,000 caps lost and your
        finances reported before and after. See {{Gambling/Alcohol}}.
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

  /* ---------------------------------------------------------- 05 */
  {
    title: "Our Oath",
    body: `
      Every Initiate swears the Oath of Fraternity before a ranking member when they
      are accepted into the Brotherhood. It is spoken aloud, standing, and it is
      binding for life.

      > By steel and sacrifice, I, (your name), bind myself to the Brotherhood of Steel.
      > I shall uphold the Codex and protect the knowledge entrusted to me with my life.
      > The mistakes of the past shall be studied and collected to protect the future.
      > Ad Victoriam.

      ## What the Oath means

      Breaking the Oath is the gravest thing a member can do. Whoever turns their
      back on it has turned their back on everyone who swore it beside them, and
      will be judged accordingly. See the file on Judgement and Penance.

      (OOC) Breaking the Oath is grounds for a PK.
    `
  },

  /* ---------------------------------------------------------- 06 */
  {
    title: "Core Tenets (IC)",
    body: `
      These are the beliefs every member is expected to hold and act on in character.

      1. **Technology is to be preserved.** The old world destroyed itself with
         tools it did not respect. We recover those tools and keep them from those
         who would misuse them.
      2. **The Brotherhood comes first.** Before personal gain, before friendships
         outside the walls, before your own comfort.
      3. **Obey the Chains That Bind.** Discipline is what separates us from raiders
         in stolen armor.
      4. **Never abandon a Brother or Sister.** We bring our people home, and we
         bring their equipment home with them.
      5. **Knowledge is to be recorded.** What is learned and not written down is
         lost the moment its keeper dies.
      6. **Carry yourself with honour.** You represent the Brotherhood to everyone
         who sees you. Act like it.
      7. **Every weapon is branded and catalogued.** Any weapon held by the
         Brotherhood, whether issued or recovered, is marked with the chapter's
         brand and entered in the Scribes' catalogue with its type, its condition
         and the name of whoever carries it. An unbranded weapon is handed to a
         Scribe for cataloguing before it is used. Carrying uncatalogued arms is
         an offence.
    `
  },

  /* ---------------------------------------------------------- 07 */
  {
    title: "Core Tenets (OOC)",
    body: `
      These are out-of-character expectations for everyone playing in the faction.
      The server rules always apply and always come first. This file does not
      repeat them. It only covers what is particular to the Brotherhood.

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

  /* ---------------------------------------------------------- 08 */
  {
    title: "Divisions and Ranks",
    body: `
      The Brotherhood is divided into orders, each with its own duty. Rank within an
      order runs from its entry rank, through the non-commissioned officers and the
      officers, to the High Council, also called High Command. Every member starts
      in the enlisted ranks before joining an order. Above them all sits the Elder.

      | **Elder** / Sentinel / Advisor (former Elders) |
      | Tier | Scribes | Knights | Paladins |
      | High Council | Head Scribe / Scribe Proctor | Head Knight / Knight Commander | Head Paladin / Paladin Commander |
      | Officers | Scribe Scholar | Knight Captain / Knight Lieutenant / Lancer Officer | Star Paladin / Paladin Lord |
      | Senior NCO | Scribe Archivist | Knight Sergeant | Senior Paladin |
      | NCO | Senior Scribe / Scribe | Master Knight / Senior Knight / Knight | Paladin |
      | Entry Rank | Acolyte | Squire | Junior Paladin |
      | **Enlisted** / Aspirant / Senior Initiate / Initiate |

      ## The orders

      - **Scribes** keep, study and copy the Brotherhood's knowledge. They run
        research, maintain the archives and treat the wounded.
      - **Knights** build, repair and maintain the Brotherhood's equipment, and form
        the bulk of its fighting strength.
      - **Paladins** are the Brotherhood's elite soldiers, trusted with its best
        armor and its hardest tasks. They also keep the Brotherhood's discipline:
        punishment, courts martial and the enforcement of the Codex are theirs.

      The orders stand side by side. A Paladin does not command a Scribe, nor a
      Scribe a Knight, simply by belonging to a different order. Authority comes
      from rank and from the chain, as set out in The Chains That Bind.

      ## Promotion

      Promotion is earned through merit, through reports of your service, and
      through the skill and dedication your superiors see in you.
    `
  },

  /* ---------------------------------------------------------- 09 */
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

  /* ---------------------------------------------------------- 10 */
  {
    title: "Customs and Address",
    body: `
      A chapter is held together by its habits as much as its laws. These are ours.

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

  /* ---------------------------------------------------------- 11 */
  {
    title: "The Sanctity of Technology",
    body: `
      The Brotherhood exists to find the technology of the old world, to understand
      it and to keep it safe. Every member is a custodian of whatever they carry.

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
    `
  },

  /* ---------------------------------------------------------- 12 */
  {
    title: "Technological Authority",
    body: `
      The Brotherhood claims the right to decide who may hold dangerous technology.
      Within the chapter, that right is held through rank.

      ## Who decides

      The Elder decides what counts as restricted technology.

      ## The armory and the archive

      The armory and the archive are held by the Scribal Quartermasters and the
      Head Scribe. Knights, Paladins and Scribes, and the ranks above them, may
      issue from them.

      ## Who may carry what

      | Equipment | Who may use it |
      | Energy weapons | Every member, from the lowest enlisted rank up. The more lethal a weapon, the higher the rank required. |
      | T-45 power armor | Knights, NCOs and above, once deemed worthy of it |
      | T-51b power armor | Paladins and Officers only |

      ## Disposal

      Only the Elder may order technology destroyed. Brotherhood technology is
      never traded, sold or lent out, by anyone, for any reason.
    `
  },

  /* ---------------------------------------------------------- 13 */
  {
    title: "Tech Mugging",
    body: `
      Tech mugging is the confiscation of dangerous technology from outsiders. It
      has to be done with discipline, or it is only banditry.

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
      - Everything of note that is confiscated is logged if of value.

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

  /* ---------------------------------------------------------- 14 */
  {
    title: "Abominations",
    body: `
      The Brotherhood holds that some things born of the old world's sins cannot be
      trusted, bargained with or allowed near its technology.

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

  /* ---------------------------------------------------------- 15 */
  {
    title: "Foreign Policy",
    body: `
      The Brotherhood is not a government and does not seek to rule the wasteland.
      It deals with outsiders only so far as the mission is served by it.

      ## Standing with other factions

      | Faction | Standing | Notes |
      | New California Republic | Hostile | Core faction. A ceasefire is possible only in extreme circumstances. |
      | Caesar's Legion | Hostile | Core faction. A ceasefire is possible only in extreme circumstances. |
      | Enclave Remnants | Hostile | Core faction. A ceasefire is possible only in extreme circumstances. |
      | Unity Remnants | Hostile | Super mutants and those who make them. See the file on Abominations. |
      | Fiends | Hostile | Raiders ruled by post-war chems. |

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

  /* ---------------------------------------------------------- 16 */
  {
    title: "Chems",
    body: `
      A soldier who is not in control of themselves is a danger to everyone beside them.

      ## The rule

      The Brotherhood permits every pre-war chem and forbids every post-war one.
      What the old world made in its laboratories was tested, measured and
      recorded. What the wasteland cooks up in a shack was not.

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

      Psycho, Buffout and Daytripper take hold of their users quickly, so they
      may only be carried or used by a member who holds a prescription. Using
      any of the three without one is treated as misuse of chems. How
      prescriptions are given is set out in the file on Scribal Prescriptions.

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

      No member may carry, use, buy or sell a post-war chem. Any found in the
      field is handed to a Scribe.
    `
  },

  /* ---------------------------------------------------------- 17 */
  {
    title: "Scribal Prescriptions",
    body: `
      Chems are medicine before they are anything else, and medicine is the
      business of the Scribes.

      A prescription is a permission slip. It allows one member to use one
      controlled chem for one stated purpose, and nothing beyond that.

      | Chem | May be prescribed for |
      | Daytripper | Crafting and looting |
      | Psycho | Combat |
      | Buffout | Combat |

      - Psycho, Buffout and Daytripper are prescription-only. No member may carry
        or use them without one.
      - Only a Senior Scribe or above may write a prescription.
      - Every prescription is recorded in the Scribes' dedicated prescriptions
        channel, so that any superior can check it.
      - Using a chem outside its prescription is treated as misuse. See the file on Chems.
      - A Scribe who prescribes carelessly answers for the result.
    `
  },

  /* ---------------------------------------------------------- 18 */
  {
    title: "Gambling/Alcohol",
    body: `
      Off-duty vices are tolerated only so far as they never touch a member's duty.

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

  /* ---------------------------------------------------------- 19 */
  {
    title: "Judgement and Penance",
    body: `
      Breaking the Codex has consequences. Judgement is given through the chain, and
      penance is set to fit the offence.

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

  /* ---------------------------------------------------------- 20 */
  {
    title: "The Future of Utah",
    body: `
      We seek to bring order back to the wasteland and to give it some measure of
      stability. But that is not our sworn duty.

      Our duty is the one Roger Maxson gave us: to gather the technology of the old
      world and keep it from those who would repeat its mistakes. Where order
      serves that duty, we will build it. Where it does not, we will not spend
      Brotherhood lives chasing it.

      Utah is ours to hold. What the wasteland makes of the peace we leave behind
      us is the wasteland's affair.
    `
  }

];
