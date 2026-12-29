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
      us either. Any good we do them comes from the mission, not in place of it.

      ## The Codex

      Every member, from the newest Initiate to the Elder, is bound by this
      document. Not knowing what it says is no defence for breaking it. It may be
      amended by the Elder, and amendments take effect when they are recorded here.
    `
  },

  /* ---------------------------------------------------------- 02 */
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

  /* ---------------------------------------------------------- 03 */
  {
    title: "Our Oath",
    body: `
      Every Initiate swears the Oath of Fraternity before a ranking member when they
      are accepted into the Brotherhood. It is spoken aloud, standing, and it is
      binding for life.

      [[This is the oath rewritten to fit the chapter's current doctrine. If the chapter has official wording, paste it over this.]]

      > I swear myself to the Brotherhood of Steel and to its Codex.
      > I will seek out the technology of the old world, and I will keep it from those unfit to hold it.
      > I will obey the Chains That Bind, and answer for those bound to me.
      > I will stand apart from the wasteland, and I will not put its causes before my own.
      > I will honour Arthur Maxson and preserve his teachings.
      > I will not abandon my Brothers and Sisters, in life or in death.
      > Ad Victoriam.

      ## What the Oath means

      An oath-breaker is not simply a rule-breaker. Whoever turns their back on the
      Oath has turned their back on everyone who swore it beside them, and will be
      judged accordingly. See the file on Judgement and Penance.
    `
  },

  /* ---------------------------------------------------------- 04 */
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

      [[Add, remove or reword tenets to match your chapter.]]
    `
  },

  /* ---------------------------------------------------------- 05 */
  {
    title: "Core Tenets (OOC)",
    body: `
      These are out-of-character expectations for everyone playing in the faction.
      The server rules always apply and always come first. This file only picks
      out the ones that matter most day to day. Read the full server rules as well.

      ## Conduct

      - Be respectful. No racism, homophobia or toxic behaviour, in character or out.
      - Respect staff decisions. Take disagreements up afterwards through the proper channels.
      - No erotic roleplay of any kind.
      - All characters must be 18 or older.
      - Keep in-character matters in character, and keep sensitive IC information out of OOC chat.

      ## Roleplay

      - No metagaming. Your character knows only what they learned in character.
      - No powergaming, and no using the rules to wriggle out of a roleplay situation.
      - Roleplay comes before combat. No one is killed on sight without proper escalation,
        unless the server rules make them kill-on-sight.
      - Follow FearRP, the New Life Rule and the mugging rules exactly as the server sets them.
      - Go easy on new players (level 10 or lower). They may not be mugged, tech
        mugged, branded or enslaved.
      - Play the Brotherhood as the Brotherhood. As a core faction we are hostile to
        the other core factions.

      ## Faction property

      - Faction armor and branded equipment are never sold, gifted or put on the Black Market.
      - No moving items or caps between your own characters.
      - Leaving the faction with its equipment is a defection, and needs Management
        approval beforehand. So does any attempt to remove a faction leader.

      ## Faction matters

      - Report rule-breaking to [[who? faction leadership / staff]] rather than dealing with it yourself.
      - [[Activity requirements, if any.]]
      - [[Rules about alternate characters in other factions, if any.]]
    `
  },

  /* ---------------------------------------------------------- 06 */
  {
    title: "Divisions and Ranks",
    body: `
      The Brotherhood is divided into orders, each with its own duty. Rank within an
      order runs from its entry rank, through the non-commissioned officers and the
      officers, to the High Council. Every member starts in the enlisted ranks
      before joining an order. Above them all sits the Elder.

      | **Elder** / Sentinel / Advisor (former Elders) |
      | Tier | Scribes | Knights | Paladins |
      | High Council | Head Scribe | Head Knight | Head Paladin |
      | Officers | Scribe Proctor / Scribe Scholar | Knight Commander / Knight Captain / Knight Lieutenant / Lancer Officer | Paladin Commander / Star Paladin / Paladin Lord |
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
        armor and its hardest tasks.

      The orders stand side by side. A Paladin does not command a Scribe, nor a
      Scribe a Knight, simply by belonging to a different order. Authority comes
      from rank and from the chain, as set out in The Chains That Bind.

      ## The Scribe orders

      By old tradition the Scribes are themselves divided by their work: the Order
      of the Sword studies weapons, the Order of the Shield studies armor and
      defences, and the Order of the Quill keeps the records and the history.

      ## Promotion

      [[How are promotions earned? Who can promote whom? Any time-in-rank or training requirements?]]

      (OOC) The server limits a core faction to 7 High Command and 15 Officers.
      No one may be made to fill in a recruitment application in order to rank up.
    `
  },

  /* ---------------------------------------------------------- 07 */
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

      [[Add any chapter-specific rules: who may bypass the chain, how the orders outrank each other, etc.]]
    `
  },

  /* ---------------------------------------------------------- 08 */
  {
    title: "Customs and Address",
    body: `
      A chapter is held together by its habits as much as its laws. These are ours.

      [[These customs are a draft. Change them to match how the chapter does things.]]

      ## Greeting and salute

      - The salute is the right fist brought to the chest.
      - "Ad Victoriam" is given as a greeting, a farewell and an answer to an order.
        It means "to victory".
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
        and read aloud. [[When? e.g. at each gathering of the chapter.]]

      ## Bearing

      - Armor and weapons are kept clean and in working order. A neglected weapon
        insults the Scribes who catalogued it.
      - Disputes between members are settled inside the walls, never in front of outsiders.
      - What is said in the bunker stays in the bunker.
    `
  },

  /* ---------------------------------------------------------- 09 */
  {
    title: "Recruitment",
    body: `
      The Brotherhood may take in outsiders who prove themselves worthy. Recruitment
      is a responsibility, not a favour, and the recruiter answers for the people
      they bring in.

      ## Who may recruit

      [[Which ranks are allowed to recruit? e.g. Knights and Scribes and above.]]

      ## Who may be recruited

      - The candidate must be human and free of mutation.
      - The candidate must be an adult. (OOC: all characters on the server are 18 or older.)
      - The candidate must come willingly and must not be bound by oath to another faction.
      - The candidate must be judged sound of mind and able to follow orders.
      - [[Any other requirements: background, interview...]]

      ## The process

      1. The recruiter interviews the candidate and vouches for them.
      2. The candidate is given the Codex to read.
      3. The candidate swears the Oath and is entered into the rolls as an Initiate.
      4. The Initiate is assigned to a superior, who is now responsible for their training.

      [[Adjust these steps to match how recruitment actually works on the server.]]

      ## The recruiter's burden

      If a recruit disgraces the Brotherhood during their time as an Initiate, the
      one who vouched for them will be asked to explain why.
    `
  },

  /* ---------------------------------------------------------- 10 */
  {
    title: "Chems",
    body: `
      A soldier who is not in control of themselves is a danger to everyone beside them.

      ## General rules

      - Recreational chem use is forbidden.
      - Medical chems (stimpaks, Rad-X, RadAway, Med-X) are used as treatment, under
        the direction of a Scribe where one is available.
      - Addiction is to be reported and treated. Hiding it is the offence.

      ## Prescription-only chems

      Because of how quickly they take hold of the people who use them, the
      following may only be carried or used by a member who holds a prescription
      from a Scribe:

      | Chem | Why it is controlled |
      | Psycho | Highly addictive. A combat stimulant that makes its user hit harder and think less. |
      | Buffout | Addictive. A steroid that raises strength and endurance for a short time. |
      | Daytripper | Addictive. Lifts the mood and the nerve, and saps strength while it lasts. |

      Using any of the three without a prescription is treated as recreational
      use. How prescriptions are given is set out in the file on Scribal
      Prescriptions.
    `
  },

  /* ---------------------------------------------------------- 11 */
  {
    title: "Scribal Prescriptions",
    body: `
      Chems are medicine before they are anything else, and medicine is the
      business of the Scribes.

      [[Set out how prescriptions work in the chapter. The points below are a starting draft.]]

      - Psycho, Buffout and Daytripper are prescription-only. No member may carry
        or use them without one.
      - Only [[which Scribe ranks?]] may prescribe chems to a member.
      - A prescription names the member, the chem, the dose and how long it lasts.
      - Prescriptions are recorded in [[where?]] so that any superior can check them.
      - Using a chem outside of a prescription is treated as recreational use. See the file on Chems.
      - A Scribe who prescribes carelessly answers for the result.
      - No chem is ever given to anyone by force, member or outsider.
    `
  },

  /* ---------------------------------------------------------- 12 */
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
      - Pay what you lose. (OOC: under server rules, failing to honour a bet can get your character perma-killed.)
    `
  },

  /* ---------------------------------------------------------- 13 */
  {
    title: "The Sanctity of Technology",
    body: `
      The Brotherhood exists because of technology: to find it, to understand it and
      to keep it safe. Every member is a custodian of whatever they carry.

      ## What we protect

      - Energy weapons and their components.
      - Power armor and its frames, plates and fusion cores.
      - Pre-war military, medical and scientific equipment.
      - Data: holotapes, terminals, schematics and research notes.

      ## A member's duties

      - Maintain your issued equipment. Report damage, do not hide it.
      - Never sell, trade, gift or lend Brotherhood technology to an outsider.
      - Never leave technology behind in the field if it can be carried or destroyed.
      - Hand in anything recovered. It belongs to the Brotherhood, not to its finder.

      [[List anything your chapter treats as restricted that is not covered above.]]
    `
  },

  /* ---------------------------------------------------------- 14 */
  {
    title: "Technological Authority",
    body: `
      The Brotherhood claims the right to decide who may hold dangerous technology.
      Within the chapter, that right is held through rank.

      [[Set out who has authority over technology in the chapter. The points below are a starting draft.]]

      - [[Who decides what counts as restricted technology?]]
      - [[Who holds the armory and the archive, and who may issue from them?]]
      - [[Which ranks may carry laser weapons, and which may wear T-45 or T-51 power armor?]]
      - [[Who may approve technology being lent, traded or destroyed?]]
    `
  },

  /* ---------------------------------------------------------- 15 */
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
      - Confiscation must be ordered or approved by [[which rank and above?]].
      - Identify yourself and state your demand before any force is used.
      - Take the technology in question and nothing else. Caps, food and personal
        effects are not ours to take.
      - A person who surrenders their technology peacefully is not to be harmed
        and is released at once.
      - Everything confiscated is logged and handed to [[the Scribes / the quartermaster]].

      ## Server rules for tech mugging (OOC)

      - You must be wearing Brotherhood faction armor.
      - You may take only what is listed in the tech recycler, from the person's
        inventory and bags.
      - Weapons and armor can only be taken if they are unequipped. You cannot make
        someone unequip them, unless the item is branded to the Brotherhood.
      - The normal mugging rules apply: the person must be restrained under FearRP
        or knocked out and bound, blindfolds come off, and the same person cannot
        be mugged again for 30 minutes.
      - Release the person when you are done. They may not be killed afterwards.
        The one exception is that ghouls and mutants may be killed after being tech mugged.
      - New players (level 10 or lower) and players who are AFK in their spawn may
        not be tech mugged.

      ## What may be confiscated

      [[e.g. energy weapons, power armor, pre-war military hardware. List exceptions, such as allied factions.]]

      ## What may not

      [[e.g. common firearms, medical supplies in use, property of allies.]]
    `
  },

  /* ---------------------------------------------------------- 16 */
  {
    title: "Abominations",
    body: `
      The Brotherhood holds that some things born of the old world's sins cannot be
      trusted, bargained with or allowed near its technology.

      [[Set your chapter's actual stance for each. Chapters differ a great deal on this.]]

      | Kind | Stance |
      | Super mutants | [[e.g. hostile. They are the Forced Evolutionary Virus given legs.]] |
      | Feral ghouls | Destroyed on sight. |
      | Non-feral ghouls | [[e.g. distrusted and barred from Brotherhood ground, but not attacked without cause]] |
      | Synthetic humans | [[e.g. destroyed, as the eastern chapter under Arthur Maxson does]] |
      | Psykers | [[e.g. put down where there is proof of their power being used]] |
      | Mutated wildlife | [[e.g. cleared when it threatens Brotherhood ground]] |

      ## Conduct

      - No abomination may be recruited into the Brotherhood.
      - No abomination may be given or allowed to keep Brotherhood technology.
      - [[Rules on speaking with, trading with or working alongside them.]]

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
    body: `
      The Brotherhood is not a government and does not seek to rule the wasteland.
      Its dealings with outsiders are guided by one question: does this serve the
      mission?

      ## Standing with other factions

      | Faction | Standing | Notes |
      | New California Republic | Hostile | Core faction. A ceasefire is possible only in extreme circumstances. |
      | Caesar's Legion | Hostile | Core faction. A ceasefire is possible only in extreme circumstances. |
      | Enclave Remnants | Hostile | Core faction. A ceasefire is possible only in extreme circumstances. |
      | [[other faction]] | [[allied / neutral / hostile]] | [[notes]] |
      | [[other faction]] | [[allied / neutral / hostile]] | [[notes]] |

      (OOC) The server requires the four core factions to be hostile to one another.
      Standing with every other faction is the chapter's own decision.

      ## Dealing with outsiders

      - Be civil. Hostility without cause makes enemies the Brotherhood does not need.
      - Only [[which rank and above?]] may negotiate or make agreements on the Brotherhood's behalf.
      - Outsiders are not brought onto Brotherhood ground without [[whose permission?]].
      - Nothing about the Brotherhood's numbers, stores or defences is shared with outsiders.
      - Threats and warnings are given face to face, never over the open radio.
    `
  },

  /* ---------------------------------------------------------- 18 */
  {
    title: "Judgement and Penance",
    body: `
      Breaking the Codex has consequences. Judgement is given through the chain, and
      penance is set to fit the offence.

      ## Who judges

      [[Who can hand out punishment at each level? e.g. NCOs for minor offences, officers for major, the Elder for capital.]]

      ## Offences and penance

      [[Replace with your chapter's real scale.]]

      | Level | Examples | Penance |
      | Minor | Lateness, poor upkeep of gear, disrespect | Reprimand, extra duties, drills |
      | Serious | Disobeying an order, losing equipment through neglect, chem use | Demotion, loss of armor or weapon privileges, confinement |
      | Grave | Desertion, giving technology to outsiders, harming a Brother or Sister | Stripping of rank, exile, or execution |

      ## The right to be heard

      Any member accused of a serious or grave offence may speak in their own
      defence before judgement is passed.

      ## Server rules (OOC)

      - An execution is a perma-kill. It needs a valid PK reason under the server
        rules and a staff member to approve it.
      - Removing a character from the server entirely (a CK) needs Management approval.
      - Taking faction equipment back from a discharged member needs a reason that staff approve.

      ## Exile

      An exile leaves with nothing that belongs to the Brotherhood. Their name is
      struck from the rolls.
    `
  },

  /* ---------------------------------------------------------- 19 */
  {
    title: "History of the Brotherhood",
    body: `
      ## Mariposa

      The Brotherhood began with a mutiny. In October 2077, soldiers of the United
      States Army guarding the Mariposa Military Base in California learned what the
      scientists there were doing: testing the Forced Evolutionary Virus on military
      prisoners. Captain Roger Maxson took command of the base. The scientists were
      questioned and executed, and on 20 October Maxson went on the radio and
      declared his unit in full desertion from the Army.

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

      ## Utah

      The Utah Chapter never needed bringing back. It has stood here for
      generations and still holds to the mission as Roger Maxson gave it.
    `
  },

  /* ---------------------------------------------------------- 20 */
  {
    title: "The Future of Utah",
    body: `
      [[This file is for the chapter's own direction. Some things worth covering:]]

      - [[Where the Utah Chapter stands today.]]
      - [[What Elder Titus has set as its goals.]]
      - [[What is expected of every member in getting there.]]
    `
  }

];
