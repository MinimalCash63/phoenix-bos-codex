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
  tabTitle:       "Brotherhood of Steel • Codex",   // browser tab
  headerName:     "Brotherhood of Steel",           // top left
  headerTerminal: "Project: Phoenix",               // top left, after the //
  coverLine:      "The Brotherhood of Steel",       // small line above the big title
  title:          "CODEX",
  motto:          "Recover what was lost. Guard what remains. Uphold the Codex. Serve the Brotherhood.",
  credits:        "By Decree of [[Elder's name]]\nCredited to Proctor Greyson Creed & Sentinel Maxson Black",
  footerRight:    "Scribe Archive // Read Only"     // bottom right
};

CODEX.files = [

  /* ---------------------------------------------------------- 01 */
  {
    title: "Introduction",
    body: `
      This is the Codex of the Brotherhood of Steel. It sets out who we are, what we
      believe, how we are organised and what is expected of every Brother and Sister
      who wears our colours.

      Every member, from the newest Initiate to the Elder, is bound by it. Not knowing
      what the Codex says is no defence for breaking it. Read it in full, and come
      back to it whenever you are unsure.

      The Codex is a living document. It may be amended by the Elder, and amendments
      take effect when they are recorded here.

      ## How to read this terminal

      - Pick a file from the directory, or use PREV and NEXT to read straight through.
      - The left and right arrow keys also turn the page. Escape returns to the directory.
      - Files marked (IC) describe how the Brotherhood behaves in character.
      - Files marked (OOC) are rules for players, out of character.
    `
  },

  /* ---------------------------------------------------------- 02 */
  {
    title: "Our Oath",
    body: `
      Every Initiate swears the Oath before a ranking member when they are accepted
      into the Brotherhood. It is spoken aloud, standing, and it is binding for life.

      [[Replace this with your chapter's own oath if it has one. The wording below is a stand-in.]]

      > I give my arm to the Brotherhood, that it may be strong.
      > I give my mind to the Brotherhood, that it may be wise.
      > I will recover what was lost and guard what remains.
      > I will follow the chain that binds me, and answer for those bound to me.
      > I will keep the Codex, and I will not abandon my Brothers and Sisters.
      > Ad Victoriam.

      ## What the Oath means

      An oath-breaker is not simply a rule-breaker. Whoever turns their back on the
      Oath has turned their back on everyone who swore it beside them, and will be
      judged accordingly. See the file on Judgement and Penance.
    `
  },

  /* ---------------------------------------------------------- 03 */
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
      - The candidate must come willingly and must not be bound by oath to another faction.
      - The candidate must be judged sound of mind and able to follow orders.
      - [[Any other requirements: age of character, background, application, interview...]]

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

  /* ---------------------------------------------------------- 04 */
  {
    title: "Divisions and Ranks",
    body: `
      The Brotherhood is divided into orders, each with its own duty. Rank within an
      order runs from the enlisted tier, through the non-commissioned officers, to
      the officers. Above them all sits the Elder.

      [[This table is a placeholder. Fill in your real rank names. Use " / " to put several ranks in one cell.]]

      | Tier | Scribes | Knights | Paladins |
      | High Command | [[Head Scribe]] | [[Head Knight]] | [[Head Paladin]] |
      | Officers | [[rank]] / [[rank]] | [[rank]] / [[rank]] | [[rank]] / [[rank]] |
      | NCO | [[rank]] / [[rank]] | [[rank]] / [[rank]] | [[rank]] / [[rank]] |
      | Enlisted | [[rank]] | [[rank]] | [[rank]] |
      | Entry | Initiate | Initiate | Initiate |

      ## The orders

      - **Scribes** keep, study and copy the Brotherhood's knowledge. They run
        research, maintain the archives and treat the wounded.
      - **Knights** build, repair and maintain the Brotherhood's equipment, and form
        the bulk of its fighting strength.
      - **Paladins** are the Brotherhood's elite soldiers, trusted with its best
        armor and its hardest tasks.

      [[Add, remove or rename orders to match the faction.]]

      ## Promotion

      [[How are promotions earned? Who can promote whom? Any time-in-rank or training requirements?]]
    `
  },

  /* ---------------------------------------------------------- 05 */
  {
    title: "The Chain That Binds",
    body: `
      The Chain That Binds is the oldest law of the Brotherhood. It governs how
      orders are given and how they are followed.

      ## The law

      - Orders travel down the chain one link at a time. A superior gives orders to
        those directly beneath them.
      - Concerns travel up the chain the same way. Take them to your direct superior,
        not over their head.
      - A lawful order is obeyed, promptly and without public argument.
      - Whoever gives an order is responsible for what comes of it.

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
      3. **Obey the Chain That Binds.** Discipline is what separates us from raiders
         in stolen armor.
      4. **Never abandon a Brother or Sister.** We bring our people home, and we
         bring their equipment home with them.
      5. **Knowledge is to be recorded.** What is learned and not written down is
         lost the moment its keeper dies.
      6. **Carry yourself with honour.** You represent the Brotherhood to everyone
         who sees you. Act like it.

      [[Add, remove or reword tenets to match your chapter.]]
    `
  },

  /* ---------------------------------------------------------- 07 */
  {
    title: "Core Tenets (OOC)",
    body: `
      These are out-of-character expectations for everyone playing in the faction.
      They sit on top of the server's own rules, which always apply.

      [[This whole file is a draft. Replace it with the faction's real OOC rules.]]

      - Follow the server rules at all times. Faction rank gives no exemption.
      - Keep in-character conflict in character. Do not carry grudges into OOC chat.
      - Respect the people you play with, inside the faction and out of it.
      - Stay in character while on duty. Use the proper OOC channels when you must speak out of it.
      - Do not use faction equipment, armor or weapons for anything other than faction roleplay.
      - Report rule-breaking to [[who? faction leadership / staff]] rather than dealing with it yourself.
      - [[Activity requirements, if any.]]
      - [[Rules about alternate characters in other factions, if any.]]
    `
  },

  /* ---------------------------------------------------------- 08 */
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

  /* ---------------------------------------------------------- 09 */
  {
    title: "Technological Authority",
    body: `
      The Brotherhood claims the right to decide who may hold dangerous technology.
      That claim has to be exercised with discipline, or it is only banditry.

      ## Confiscation

      [[Set out the faction's rules on confiscating tech from outsiders. The points below are a starting draft.]]

      - Confiscation must be ordered or approved by [[which rank and above?]].
      - Identify yourself and state your demand before any force is used.
      - Take the technology in question and nothing else. Caps, food and personal
        effects are not ours to take.
      - A person who surrenders their technology peacefully is not to be harmed.
      - Everything confiscated is logged and handed to [[the Scribes / the quartermaster]].

      ## What may be confiscated

      [[e.g. energy weapons, power armor, pre-war military hardware. List exceptions, such as allied factions.]]

      ## What may not

      [[e.g. common firearms, medical supplies in use, property of allies.]]
    `
  },

  /* ---------------------------------------------------------- 10 */
  {
    title: "Arms and Armor",
    body: `
      The Brotherhood's equipment is issued, not owned. It is given according to
      rank and training, and it can be taken back.

      ## Power armor

      | Armor | Issued to | Notes |
      | T-45 | [[rank and above]] | [[training or certification needed?]] |
      | T-51 | [[rank and above]] | [[training or certification needed?]] |

      - Power armor is worn on duty and returned to [[where?]] afterwards.
      - Loss of a suit is reported immediately and investigated.

      ## Weapons

      | Weapon | Issued to |
      | Laser pistol | [[rank and above]] |
      | Laser rifle | [[rank and above]] |
      | [[other weapons]] | [[rank and above]] |

      ## Uniform

      [[What do members wear off duty or below power armor rank? Any rules on insignia or colours?]]
    `
  },

  /* ---------------------------------------------------------- 11 */
  {
    title: "Research",
    body: `
      Recovering technology is half the work. Understanding it is the other half,
      and that work belongs to the Scribes.

      ## How research is run

      [[Describe how research works for the faction on the server: who can start a project, how it is approved, where results are recorded.]]

      - Research projects are approved by [[which rank?]].
      - Findings are written up and filed in the archive. Unrecorded work does not count.
      - Dangerous experiments require [[what sign-off or precautions?]].

      ## Forbidden study

      The Brotherhood was founded by soldiers who saw what unrestrained science did
      to living people. Some lines are not crossed.

      - No experimentation on unwilling human subjects.
      - No work with the Forced Evolutionary Virus or its derivatives.
      - [[Anything else your chapter forbids.]]
    `
  },

  /* ---------------------------------------------------------- 12 */
  {
    title: "Abominations",
    body: `
      The Brotherhood holds that some things born of the old world's sins cannot be
      trusted, bargained with or allowed near its technology.

      [[Set your chapter's actual stance for each. Chapters differ a great deal on this.]]

      | Kind | Stance |
      | Super mutants | [[e.g. hostile on sight]] |
      | Feral ghouls | [[e.g. destroyed on sight]] |
      | Non-feral ghouls | [[e.g. tolerated / barred from Brotherhood ground / hostile]] |
      | Synthetic humans | [[stance]] |
      | Mutated wildlife | [[e.g. cleared when it threatens Brotherhood ground]] |

      ## Conduct

      - No abomination may be recruited into the Brotherhood.
      - No abomination may be given or allowed to keep Brotherhood technology.
      - [[Rules on speaking with, trading with or working alongside them.]]
    `
  },

  /* ---------------------------------------------------------- 13 */
  {
    title: "Chems, Alcohol and Gambling",
    body: `
      A soldier who is not in control of themselves is a danger to everyone beside them.

      ## Chems

      - Recreational chem use is forbidden.
      - Medical chems (stimpaks, Rad-X, RadAway, Med-X) are used as treatment, under
        the direction of a Scribe where one is available.
      - Combat chems may only be used when [[authorised by whom, and in what circumstances?]].
      - Addiction is to be reported and treated. Hiding it is the offence.

      ## Alcohol

      [[e.g. permitted off duty and in moderation; never in armor, never on duty.]]

      ## Gambling

      [[e.g. permitted between members for caps only; never with Brotherhood equipment as a stake.]]
    `
  },

  /* ---------------------------------------------------------- 14 */
  {
    title: "Foreign Policy",
    body: `
      The Brotherhood is not a government and does not seek to rule the wasteland.
      Its dealings with outsiders are guided by one question: does this serve the
      mission?

      ## Standing with other factions

      [[Fill in the factions present on the server and where the Brotherhood stands with each.]]

      | Faction | Standing | Notes |
      | [[faction]] | [[allied / neutral / hostile]] | [[notes]] |
      | [[faction]] | [[allied / neutral / hostile]] | [[notes]] |
      | [[faction]] | [[allied / neutral / hostile]] | [[notes]] |

      ## Dealing with outsiders

      - Be civil. Hostility without cause makes enemies the Brotherhood does not need.
      - Only [[which rank and above?]] may negotiate or make agreements on the Brotherhood's behalf.
      - Outsiders are not brought onto Brotherhood ground without [[whose permission?]].
      - Nothing about the Brotherhood's numbers, stores or defences is shared with outsiders.
    `
  },

  /* ---------------------------------------------------------- 15 */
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

      ## Exile

      An exile leaves with nothing that belongs to the Brotherhood. Their name is
      struck from the rolls.
    `
  },

  /* ---------------------------------------------------------- 16 */
  {
    title: "History of the Brotherhood",
    body: `
      ## Mariposa

      The Brotherhood began with a mutiny. In October 2077, soldiers of the United
      States Army guarding the Mariposa Military Base in California learned what the
      scientists there were doing: testing the Forced Evolutionary Virus on military
      prisoners. Their commanding officer could not live with it. Captain Roger
      Maxson took command, put the scientists on trial, and declared his unit free
      of a government that had ordered such things.

      Days later the bombs fell, and there was no government left to desert from.

      ## The Exodus

      Maxson led the soldiers and their families out of Mariposa and across the
      ruined country to the bunker at Lost Hills. Many did not survive the march.
      Those who did became the first of the Brotherhood of Steel.

      ## The founding

      Maxson gave his people a purpose that would outlast him. They would gather
      the technology of the old world and guard it, so that the mistakes that ended
      that world could not be made again. He organised them into Scribes, Knights
      and Paladins under the rule of the Elders, and set down the first words of
      the Codex.

      ## The chapters

      In the generations since, expeditions have carried the Brotherhood far from
      Lost Hills. Some returned. Others put down roots and became chapters in their
      own right, each shaped by the land it found itself in.

      Ours is one of them. Its story is in the next file.
    `
  },

  /* ---------------------------------------------------------- 17 */
  {
    title: "History of This Chapter",
    body: `
      [[This file is for your chapter's own story. Some things worth covering:]]

      - [[The chapter's name and where it is based.]]
      - [[Where it came from: which expedition, sent by whom, and why.]]
      - [[Its founding Elder and any notable leaders since.]]
      - [[The major events that shaped it.]]
      - [[The state of the chapter today, and what it is working towards.]]
    `
  }

];
