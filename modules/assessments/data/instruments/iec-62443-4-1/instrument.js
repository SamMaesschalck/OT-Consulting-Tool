/* Copyright (c) 2026 SolutionsPT. All rights reserved. Proprietary and confidential; licensed use only, see LICENCE.txt. */
// AUTO-GENERATED from data/instruments/iec-62443-4-1/instrument.json - do not edit; edit the .json then re-run scripts/build-data.ps1
window.App = window.App || {};
window.App.Data = window.App.Data || {};
window.App.Data.instruments = window.App.Data.instruments || {};
window.App.Data.instruments["iec-62443-4-1"] = window.App.Data.instruments["iec-62443-4-1"] || {};
window.App.Data.instruments["iec-62443-4-1"].instrument = {
    "id":  "iec-62443-4-1",
    "title":  "ISA/IEC 62443-4-1 Secure Product Development Lifecycle Assessment",
    "display":  {
                    "standardRef":  "ISA/IEC 62443-4-1",
                    "elementNoun":  "practice",
                    "elementNounTitle":  "Practice",
                    "elementNounPlural":  "practices",
                    "requirementNoun":  "requirement",
                    "programmeNoun":  "secure product development lifecycle",
                    "programmeTitle":  "Secure development lifecycle",
                    "elementShort":  "practice",
                    "elementShortPlural":  "practices",
                    "elementSheet":  "By practice",
                    "targetSource":  "the product's security requirements and customer commitments"
                },
    "framework":  "ISA/IEC 62443-4-1",
    "edition":  "2018",
    "family":  "iec-62443",
    "contentVersion":  "1.0.0",
    "scoringFamily":  "program-maturity-ml",
    "scoringProfileRef":  "program-maturity-ml",
    "targetDimension":  "supplier",
    "targetDimensionLabel":  "Supplier / product developer (development organisation or product line)",
    "status":  "active-skeleton",
    "framing":  "ISA/IEC 62443-4-1 sets out process requirements for the secure development of products used in industrial automation and control systems. The assessment looks at a supplier\u0027s product development practices, and the asset owner\u0027s environment is outside its scope. The requirements are grouped into eight practices and assessed at maturity levels ML1 to ML4, on the same maturity model as 62443-2-1:2024.",
    "sourceNote":  "Practice structure and requirement list extracted and verified from the 62443-4-1 document held in the project. Requirement titles are verified; assessor framing is paraphrased; \u0027verbatimText\u0027 and \u0027otLens\u0027 slots are empty for the licence holder to populate. ML anchors are paraphrased. Source: ISA/IEC 62443-4-1 (copyright IEC/ISA).",
    "maturityNote":  "Reuses the program-maturity-ml scoring family (ML1 Initial / ML2 Managed / ML3 Defined-Practiced / ML4 Improving) defined for 62443-2-1:2024. 4-1 itself uses a maturity model for these practices, so this is the natural fit.",
    "maturityModel":  {
                          "basis":  "CMMI-SVC; MLs apply independently per requirement; documentation required from ML2 upward",
                          "levels":  [
                                         {
                                             "id":  "ML1",
                                             "name":  "Initial",
                                             "anchor":  "The process is performed, but ad hoc and often without full documentation, so it is hard to show that it is done consistently over time.",
                                             "shortAnchor":  "Performed ad hoc, with little or no documentation.",
                                             "readAs":  "ad hoc",
                                             "glossary":  "The process is ad hoc, if it is performed at all, and depends on the individuals involved."
                                         },
                                         {
                                             "id":  "ML2",
                                             "name":  "Managed",
                                             "anchor":  "Written procedures or training describe how to manage and perform the process. Practice is repeatable and follows documented plans. ML2 is the first level that requires documentation.",
                                             "shortAnchor":  "Documented procedures or training, repeatable and managed to plan.",
                                             "readAs":  "documented and repeatable",
                                             "glossary":  "The process is documented and can be repeated. ML2 is the first level that requires documentation."
                                         },
                                         {
                                             "id":  "ML3",
                                             "name":  "Defined / Practiced",
                                             "anchor":  "The ML2 process is actively practised in product development, and its performance is shown to repeat over time.",
                                             "shortAnchor":  "Documented process actively practised, repeatable over time.",
                                             "readAs":  "actively practised in product development",
                                             "glossary":  "The documented process is used on real product development work and is shown to repeat over time."
                                         },
                                         {
                                             "id":  "ML4",
                                             "name":  "Improving",
                                             "anchor":  "Process metrics show that the process is effective or that its performance is improving. The supplier improves the process through technical, procedural or management changes.",
                                             "shortAnchor":  "Measured with metrics and improved over time.",
                                             "readAs":  "metrics-driven improvement",
                                             "glossary":  "The process is measured, and the measurements are used to improve it."
                                         }
                                     ],
                          "_display":  "Show these full definitions ONCE in a help/reference panel, not inline on every requirement. The per-requirement selector uses achievedScale.ordered[].short labels only."
                      },
    "themeNames":  {
                       "sdl":  "Secure product development lifecycle"
                   },
    "elements":  [
                     {
                         "id":  "SM",
                         "name":  "Practice 1: Security management",
                         "summary":  "This practice covers how the supplier manages secure product development as a whole, including ownership, scope, expertise, the security of the development environment and continuous improvement."
                     },
                     {
                         "id":  "SR",
                         "name":  "Practice 2: Specification of security requirements",
                         "summary":  "The supplier is expected to capture the product\u0027s security context and threat model and turn them into documented, reviewed security requirements."
                     },
                     {
                         "id":  "SD",
                         "name":  "Practice 3: Secure by design",
                         "summary":  "Secure design principles, defence in depth and design review make security part of the product from the start."
                     },
                     {
                         "id":  "SI",
                         "name":  "Practice 4: Secure implementation",
                         "summary":  "Secure coding standards and implementation reviews catch weaknesses as the design is turned into code."
                     },
                     {
                         "id":  "SVV",
                         "name":  "Practice 5: Security verification and validation testing",
                         "summary":  "Testing confirms that the security requirements are met and the threats mitigated. It includes vulnerability and penetration testing by suitably independent testers."
                     },
                     {
                         "id":  "DM",
                         "name":  "Practice 6: Management of security-related issues",
                         "summary":  "Security issues found in the product after development have to be received, reviewed, assessed, fixed and disclosed."
                     },
                     {
                         "id":  "SUM",
                         "name":  "Practice 7: Security update management",
                         "summary":  "Security updates and patches need to be qualified, documented and delivered reliably and in good time."
                     },
                     {
                         "id":  "SG",
                         "name":  "Practice 8: Security guidelines",
                         "summary":  "Users need documentation that lets them deploy, harden, operate and dispose of the product securely."
                     }
                 ],
    "requirements":  [
                         {
                             "id":  "SM1",
                             "elementId":  "SM",
                             "theme":  "sdl",
                             "code":  "SM-1",
                             "title":  "Development process",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The supplier works to a defined, written secure development process that covers the product across its lifecycle, and teams follow it.",
                             "promptQuestions":  ["How would a new developer on your team find out what your secure development process expects of them?", "Which stages of a product\u0027s life does your process cover?", "Walk me through how the process was applied on your most recent release."],
                             "rationale":  "A documented process lets secure development be repeated whoever is on the team. Without one, security quality varies from product to product and the supplier cannot give a customer or regulator assurance about it."
                         },
                         {
                             "id":  "SM2",
                             "elementId":  "SM",
                             "theme":  "sdl",
                             "code":  "SM-2",
                             "title":  "Identification of responsibilities",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Each security task in development has a named role or person responsible for it, and those responsibilities are written down.",
                             "promptQuestions":  ["Who is responsible for security decisions on this product?", "When a security task sits between engineering and QA, who picks it up?", "Show me how security roles were assigned on your current project."],
                             "rationale":  "Security work with no named owner tends not to get done. Clear responsibilities stop secure development tasks falling between engineering, QA and product management."
                         },
                         {
                             "id":  "SM3",
                             "elementId":  "SM",
                             "theme":  "sdl",
                             "code":  "SM-3",
                             "title":  "Identification of applicability",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "For each product and component, the supplier has decided which parts of its secure development process apply.",
                             "promptQuestions":  ["How do you decide which parts of the process a given product or component goes through?", "Which components have you left out of parts of the process, and on what grounds?", "Can you show me that decision for one of your current products?"],
                             "rationale":  "Not every product or component needs every part of the process. Deciding where each part applies puts the effort where the product risk calls for it."
                         },
                         {
                             "id":  "SM4",
                             "elementId":  "SM",
                             "theme":  "sdl",
                             "code":  "SM-4",
                             "title":  "Security expertise",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Staff working on the product have the security skills the process calls for, gained through training or by hiring people who already have them.",
                             "promptQuestions":  ["How do you know your developers and testers have the security skills the process needs?", "What security training does a developer get when they join?", "Where the team lacks a security skill, how do you fill the gap?"],
                             "rationale":  "A secure development process run by people without security skills can look rigorous on paper and still find few real weaknesses."
                         },
                         {
                             "id":  "SM5",
                             "elementId":  "SM",
                             "theme":  "sdl",
                             "code":  "SM-5",
                             "title":  "Process scoping",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The supplier has set out what its development process covers: which products, which versions and which components fall inside it.",
                             "promptQuestions":  ["Which products and versions are inside the scope of your secure development process?", "Where do older versions still in service sit in that scope?", "Who decides when a new component comes into scope?"],
                             "rationale":  "Where scope is undefined, parts of a product end up treated as someone else\u0027s problem."
                         },
                         {
                             "id":  "SM6",
                             "elementId":  "SM",
                             "theme":  "sdl",
                             "code":  "SM-6",
                             "title":  "File integrity",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Files and other artefacts produced during development are protected so that any tampering with them would be detected.",
                             "promptQuestions":  ["How would you know if someone changed source code or a build artefact without authority?", "Which kinds of development files do your integrity checks cover?", "Tell me about the last time an integrity check flagged a change. What happened?"],
                             "rationale":  "If development artefacts can be altered without anyone noticing, an attacker can plant weaknesses before any later control applies, and the tampering is hard to spot afterwards."
                         },
                         {
                             "id":  "SM7",
                             "elementId":  "SM",
                             "theme":  "sdl",
                             "code":  "SM-7",
                             "title":  "Development environment security",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Development tools, build systems and code repositories are protected from compromise, along with the rest of the environment the product is built in.",
                             "promptQuestions":  ["How do you protect your build servers and code repositories from compromise?", "Who can change the build pipeline, and how is that access controlled?", "How would you spot that a tool in the pipeline had been tampered with?"],
                             "rationale":  "A compromised build system or repository can poison every product that passes through it, which makes it one of the most damaging forms of supply chain attack."
                         },
                         {
                             "id":  "SM8",
                             "elementId":  "SM",
                             "theme":  "sdl",
                             "code":  "SM-8",
                             "title":  "Controls for private keys",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Private keys the supplier uses to sign software or protect the product are kept under tight control, so nobody can steal them or use them improperly.",
                             "promptQuestions":  ["Where are your signing keys kept, and who can use them?", "What stops someone signing a build outside the normal release process?", "What would you do if a signing key were exposed?"],
                             "rationale":  "Signing keys let users trust that a product or update is genuine. With a stolen key, an attacker can sign malware that passes as legitimate, which undermines trust in every update the supplier issues."
                         },
                         {
                             "id":  "SM9",
                             "elementId":  "SM",
                             "theme":  "sdl",
                             "code":  "SM-9",
                             "title":  "Security requirements for externally provided components",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Security requirements apply to components from outside the company, such as third-party and open source software, as well as to code written in house.",
                             "promptQuestions":  ["How do you decide whether an open source or third-party component is secure enough to use?", "How do you keep track of the external components inside each product?", "Walk me through the last time you replaced a component on security grounds."],
                             "rationale":  "Third-party and open source components bring their own vulnerabilities into the product. Unless security requirements also apply to them, weaknesses in code the supplier did not write can undo the supplier\u0027s own good practice."
                         },
                         {
                             "id":  "SM10",
                             "elementId":  "SM",
                             "theme":  "sdl",
                             "code":  "SM-10",
                             "title":  "Custom developed components from third-party suppliers",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "When another company builds custom components for the supplier, the supplier manages the security of those components.",
                             "promptQuestions":  ["What security requirements do you place on companies that develop components for you?", "How do you check that an outsourced component was built to your standard?", "Show me how this worked for a component you had developed recently."],
                             "rationale":  "Outsourced development can bring back the risks the process exists to control. Managing the third party\u0027s security holds custom components to the same standard as in-house code."
                         },
                         {
                             "id":  "SM11",
                             "elementId":  "SM",
                             "theme":  "sdl",
                             "code":  "SM-11",
                             "title":  "Assessing and addressing security-related issues",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Security issues found while the product is still in development are assessed and dealt with through a defined route.",
                             "promptQuestions":  ["When a tester or developer finds a security issue during development, what happens next?", "Who decides whether an issue can stay open at release?", "Walk me through a recent issue from discovery to closure."],
                             "rationale":  "An issue found during development is cheapest to fix then and does most harm if it ships. A defined route for assessing and fixing these issues stops known problems reaching the customer."
                         },
                         {
                             "id":  "SM12",
                             "elementId":  "SM",
                             "theme":  "sdl",
                             "code":  "SM-12",
                             "title":  "Process verification",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The supplier checks that development teams follow the written process in their day-to-day work.",
                             "promptQuestions":  ["How do you check that teams follow the process?", "Who carries out those checks?", "What did your most recent check find?"],
                             "rationale":  "A process that is written down and not followed gives false assurance."
                         },
                         {
                             "id":  "SM13",
                             "elementId":  "SM",
                             "theme":  "sdl",
                             "code":  "SM-13",
                             "title":  "Continuous improvement",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Lessons learned feed back into the development process so that it gets better over time.",
                             "promptQuestions":  ["How do lessons from incidents or reviews make their way back into your process?", "What has changed in your process in the last year, and what prompted it?", "Who decides whether a proposed change to the process is adopted?"],
                             "rationale":  "Threats and attack techniques change, and a development process that is never improved falls behind the risks the product will face."
                         },
                         {
                             "id":  "SR1",
                             "elementId":  "SR",
                             "theme":  "sdl",
                             "code":  "SR-1",
                             "title":  "Product security context",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The supplier records how and where the product is meant to be used, and the security assumptions that come with that use.",
                             "promptQuestions":  ["How do you describe the environment your product is expected to run in?", "What does the product assume about the network and site around it?", "How do you update that picture when the product is sold into a new kind of site?"],
                             "rationale":  "The same product needs different protection in different settings, so its security requirements depend on how and where it will be used."
                         },
                         {
                             "id":  "SR2",
                             "elementId":  "SR",
                             "theme":  "sdl",
                             "code":  "SR-2",
                             "title":  "Threat model",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "A threat model for the product is built, kept up to date and used to set the product\u0027s security requirements.",
                             "promptQuestions":  ["Who takes part in building the threat model for a product?", "What triggers an update to the threat model?", "Show me a security requirement that came from the threat model."],
                             "rationale":  "A product cannot be required to resist threats nobody has identified. The threat model ties the security requirements to the attack paths the product will face."
                         },
                         {
                             "id":  "SR3",
                             "elementId":  "SR",
                             "theme":  "sdl",
                             "code":  "SR-3",
                             "title":  "Product security requirements",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The product\u0027s security requirements are written down, and they are drawn from the security context and the threat model.",
                             "promptQuestions":  ["Where do your product security requirements come from?", "How do you trace a requirement back to a threat or an assumption?", "Can you show me a recent requirement and where it came from?"],
                             "rationale":  "Security expectations that are not written down cannot be designed or tested against."
                         },
                         {
                             "id":  "SR4",
                             "elementId":  "SR",
                             "theme":  "sdl",
                             "code":  "SR-4",
                             "title":  "Product security requirements content",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Each security requirement is specific enough for a developer to build and a tester to test.",
                             "promptQuestions":  ["How do you decide a security requirement is clear enough to build and test?", "What happens when a developer finds a requirement too vague to act on?", "Pick one requirement and show me how it was tested."],
                             "rationale":  "A requirement too vague to implement or test has little effect, and designers and testers may each read it differently."
                         },
                         {
                             "id":  "SR5",
                             "elementId":  "SR",
                             "theme":  "sdl",
                             "code":  "SR-5",
                             "title":  "Security requirements review",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The security requirements are reviewed to confirm they are complete, correct and consistent with each other.",
                             "promptQuestions":  ["Who reviews the security requirements, and at what point?", "What did the last review change?", "How do you record what a requirements review found?"],
                             "rationale":  "Requirements that are never reviewed carry their gaps and contradictions into the design. A review catches them while they are still cheap to fix."
                         },
                         {
                             "id":  "SD1",
                             "elementId":  "SD",
                             "theme":  "sdl",
                             "code":  "SD-1",
                             "title":  "Secure design principles",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The product\u0027s design follows recognised secure design principles, such as least privilege.",
                             "promptQuestions":  ["Which secure design principles do your designers work to?", "How do you show that a design applied them?", "Walk me through a design decision on the current product that was driven by security."],
                             "rationale":  "Security built into the design costs far less and works better than security added later, because design is the stage where the product\u0027s resilience is easiest to influence."
                         },
                         {
                             "id":  "SD2",
                             "elementId":  "SD",
                             "theme":  "sdl",
                             "code":  "SD-2",
                             "title":  "Defense in depth design",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Defence in depth is built into the design: the product has several layers of protection and never relies on one measure alone.",
                             "promptQuestions":  ["If an attacker got past your first line of protection, what would stop them next?", "How does your design process look for places where one measure stands alone?", "Show me where defence in depth appears in the design of the current product."],
                             "rationale":  "A product that relies on one protective measure is fully exposed once that measure is defeated."
                         },
                         {
                             "id":  "SD3",
                             "elementId":  "SD",
                             "theme":  "sdl",
                             "code":  "SD-3",
                             "title":  "Security design review",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The design is reviewed for security before coding starts, so flaws are found early.",
                             "promptQuestions":  ["Who takes part in a security design review?", "What happens to a design that fails the review?", "Can you walk me through the last design review and what it found?"],
                             "rationale":  "Design flaws found after implementation are expensive to fix and are often shipped anyway."
                         },
                         {
                             "id":  "SD4",
                             "elementId":  "SD",
                             "theme":  "sdl",
                             "code":  "SD-4",
                             "title":  "Secure design best practices",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The supplier uses secure design practices that fit the product and the technologies it is built on.",
                             "promptQuestions":  ["Which design practices do you follow for the technologies this product uses?", "How do you keep those practices current as the technology changes?", "Who decides which practices apply when you adopt a new technology?"],
                             "rationale":  "Established design practices capture lessons from other people\u0027s failures."
                         },
                         {
                             "id":  "SI1",
                             "elementId":  "SI",
                             "theme":  "sdl",
                             "code":  "SI-1",
                             "title":  "Security implementation review",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Code is reviewed for security to confirm it implements the secure design as intended.",
                             "promptQuestions":  ["How do you review code for security?", "How do reviewers check the code against the design?", "Show me a recent security code review and what came out of it."],
                             "rationale":  "Insecure implementation can undo a secure design, so the code has to be checked against what the design intended."
                         },
                         {
                             "id":  "SI2",
                             "elementId":  "SI",
                             "theme":  "sdl",
                             "code":  "SI-2",
                             "title":  "Secure coding standards",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Developers write code to a secure coding standard, which steers them away from known kinds of vulnerability.",
                             "promptQuestions":  ["Which secure coding standard do your developers follow?", "How do you check new code against it?", "What happens when someone needs to depart from the standard?"],
                             "rationale":  "Most code-level vulnerabilities come from a familiar set of mistakes. Secure coding standards steer developers away from those mistakes before the code is written."
                         },
                         {
                             "id":  "SVV1",
                             "elementId":  "SVV",
                             "theme":  "sdl",
                             "code":  "SVV-1",
                             "title":  "Security requirements testing",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The supplier tests the product to show that its security requirements are met.",
                             "promptQuestions":  ["How do you show that each security requirement has been tested?", "Which security requirements are hard to test, and how do you handle them?", "Show me the test results for one requirement on the last release."],
                             "rationale":  "A security requirement that is never tested may not be met, and nobody would know until the product is in service."
                         },
                         {
                             "id":  "SVV2",
                             "elementId":  "SVV",
                             "theme":  "sdl",
                             "code":  "SVV-2",
                             "title":  "Threat mitigation testing",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Testing shows that the threats listed in the threat model are mitigated in the finished product.",
                             "promptQuestions":  ["How do your tests link back to the threats in the threat model?", "What happens when a test shows a threat is not mitigated?", "Walk me through how one threat was tested on the last release."],
                             "rationale":  "The threat model protects the product only if the finished product mitigates the threats it lists."
                         },
                         {
                             "id":  "SVV3",
                             "elementId":  "SVV",
                             "theme":  "sdl",
                             "code":  "SVV-3",
                             "title":  "Vulnerability testing",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The product is tested for vulnerabilities, with automated tools as part of that testing.",
                             "promptQuestions":  ["What vulnerability testing do you run on each release?", "Which automated tools do you use, and what do they miss?", "How are findings from those tools tracked through to a fix?"],
                             "rationale":  "Vulnerabilities the supplier misses before release are left for an attacker to find."
                         },
                         {
                             "id":  "SVV4",
                             "elementId":  "SVV",
                             "theme":  "sdl",
                             "code":  "SVV-4",
                             "title":  "Penetration testing",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Penetration testers try to break into the product the way an attacker would.",
                             "promptQuestions":  ["Who carries out penetration testing on your products?", "How do you decide the scope of a penetration test?", "Tell me about the findings from your most recent penetration test."],
                             "rationale":  "Penetration testing probes the product as an attacker would and finds problems that testing against each requirement misses."
                         },
                         {
                             "id":  "SVV5",
                             "elementId":  "SVV",
                             "theme":  "sdl",
                             "code":  "SVV-5",
                             "title":  "Independence of testers",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Security testing is done by people far enough removed from the developers that the results can be trusted.",
                             "promptQuestions":  ["Who tests the product\u0027s security, and how are they separated from the developers?", "In what cases do developers test their own code for security?", "How do you decide how much independence a test needs?"],
                             "rationale":  "Developers who test only their own work tend to miss what they overlooked while building it. Independent testers bring a fresh view and make the results credible."
                         },
                         {
                             "id":  "DM1",
                             "elementId":  "DM",
                             "theme":  "sdl",
                             "code":  "DM-1",
                             "title":  "Receiving notifications of security-related issues",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The supplier has a defined way to take in reports of security issues from anyone, whether researchers, customers or its own staff.",
                             "promptQuestions":  ["How would a researcher or a customer report a vulnerability to you?", "Who sees a report once it arrives?", "Tell me about the most recent report you received from outside the company."],
                             "rationale":  "A supplier cannot fix issues it never hears about. A defined reporting channel gets vulnerabilities reported by researchers, customers and others to the people who can act on them."
                         },
                         {
                             "id":  "DM2",
                             "elementId":  "DM",
                             "theme":  "sdl",
                             "code":  "DM-2",
                             "title":  "Reviewing security-related issues",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Each reported security issue is reviewed so the supplier understands what it is and what it affects.",
                             "promptQuestions":  ["What happens to a vulnerability report in the first few days after it arrives?", "Who reviews incoming reports?", "How do you handle a report you cannot reproduce?"],
                             "rationale":  "Reports that are received and never reviewed pile up with nothing done. Review turns incoming reports into issues the supplier understands."
                         },
                         {
                             "id":  "DM3",
                             "elementId":  "DM",
                             "theme":  "sdl",
                             "code":  "DM-3",
                             "title":  "Assessing security-related issues",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Every security issue is assessed for how severe it is and what impact it could have.",
                             "promptQuestions":  ["How do you rate the severity of a security issue?", "Who settles the rating when people disagree?", "Show me how a recent issue was assessed."],
                             "rationale":  "Issues differ in seriousness, and treating them all the same either wastes effort or lets a serious one slip. Assessing them sets the order in which they are dealt with."
                         },
                         {
                             "id":  "DM4",
                             "elementId":  "DM",
                             "theme":  "sdl",
                             "code":  "DM-4",
                             "title":  "Addressing security-related issues",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Security issues are dealt with by fixing them or by putting mitigations in place.",
                             "promptQuestions":  ["How do you decide between a fix and a mitigation?", "What happens to an issue you decide not to fix?", "Walk me through a recent issue from assessment to fix."],
                             "rationale":  "An assessed issue left unfixed is a known vulnerability shipped to every user."
                         },
                         {
                             "id":  "DM5",
                             "elementId":  "DM",
                             "theme":  "sdl",
                             "code":  "DM-5",
                             "title":  "Disclosing security-related issues",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The supplier discloses security issues responsibly to the people who need to know about them.",
                             "promptQuestions":  ["How do you tell customers about a vulnerability in your product?", "How do you decide when to disclose?", "Show me the last security advisory you published."],
                             "rationale":  "The way an issue is disclosed affects whether users can protect themselves before attackers exploit it. Responsible disclosure weighs warning users against giving attackers a head start."
                         },
                         {
                             "id":  "DM6",
                             "elementId":  "DM",
                             "theme":  "sdl",
                             "code":  "DM-6",
                             "title":  "Periodic review of security defect management practices",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Every so often the supplier reviews how it manages security defects, to keep that practice effective.",
                             "promptQuestions":  ["When did you last review how you handle security defects?", "What changed as a result?", "Who owns that review?"],
                             "rationale":  "A defect management practice that is never reviewed drifts over time like any other process."
                         },
                         {
                             "id":  "SUM1",
                             "elementId":  "SUM",
                             "theme":  "sdl",
                             "code":  "SUM-1",
                             "title":  "Security update qualification",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Each security update is qualified before release: checked to confirm that it works and brings in no new problems.",
                             "promptQuestions":  ["How do you test a security update before you release it?", "How do you check an update against the configurations your customers run?", "Tell me about an update that failed qualification. What happened?"],
                             "rationale":  "An update that breaks the product or brings in new flaws can do more harm than the vulnerability it fixes. Qualification shows the fix is safe to apply, which matters especially in OT, where stability comes first."
                         },
                         {
                             "id":  "SUM2",
                             "elementId":  "SUM",
                             "theme":  "sdl",
                             "code":  "SUM-2",
                             "title":  "Security update documentation",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Documentation goes out with every security update, telling users what it fixes and how to apply it.",
                             "promptQuestions":  ["What information goes out with a security update?", "How does an operator learn whether an update needs downtime?", "Show me the notes for your most recent security update."],
                             "rationale":  "Users cannot apply an update sensibly without knowing what it changes. Good documentation lets an operator assess a patch and schedule it with confidence."
                         },
                         {
                             "id":  "SUM3",
                             "elementId":  "SUM",
                             "theme":  "sdl",
                             "code":  "SUM-3",
                             "title":  "Dependent component or operating system security update",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The supplier deals with security updates for the components and operating systems its product depends on, as well as for its own code.",
                             "promptQuestions":  ["How do you find out about a security update for an operating system or library your product depends on?", "How do you tell customers whether an operating system patch is safe to apply to your product?", "Walk me through the last third-party update you handled."],
                             "rationale":  "A product inherits the vulnerabilities of its dependencies and operating system, so their updates have to be handled as well."
                         },
                         {
                             "id":  "SUM4",
                             "elementId":  "SUM",
                             "theme":  "sdl",
                             "code":  "SUM-4",
                             "title":  "Security update delivery",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Security updates reach users through a dependable delivery route.",
                             "promptQuestions":  ["How does a security update get from you to an installed product?", "How can a customer tell that an update came from you unaltered?", "What do you do for sites with no internet connection?"],
                             "rationale":  "A fix protects users only once it reaches the installed product, so the supplier needs a dependable way to deliver it."
                         },
                         {
                             "id":  "SUM5",
                             "elementId":  "SUM",
                             "theme":  "sdl",
                             "code":  "SUM-5",
                             "title":  "Timely delivery of security patches",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Patches for security issues are delivered on a timescale that matches the risk they address.",
                             "promptQuestions":  ["How quickly do you aim to release a patch for a serious vulnerability?", "Who sets the timescale for a given patch?", "How long did your last few security patches take from report to release?"],
                             "rationale":  "A patch that arrives long after a risk becomes known leaves attackers a window to exploit it. Timing delivery to the severity of the issue narrows that window, although OT users still need time to test a patch before they apply it."
                         },
                         {
                             "id":  "SG1",
                             "elementId":  "SG",
                             "theme":  "sdl",
                             "code":  "SG-1",
                             "title":  "Product defense in depth",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Users get guidance from the supplier on the defence in depth features built into the product itself.",
                             "promptQuestions":  ["What do you tell users about the protective features built into the product?", "How do you keep that guidance current when features change?", "Which protective features do customers most often leave unused?"],
                             "rationale":  "Users cannot use protective features they do not know about."
                         },
                         {
                             "id":  "SG2",
                             "elementId":  "SG",
                             "theme":  "sdl",
                             "code":  "SG-2",
                             "title":  "Defense in depth measures expected in the environment",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The supplier writes down the defence in depth measures the product expects its operating environment to provide.",
                             "promptQuestions":  ["What does your product assume the customer\u0027s network will provide?", "How do you tell customers about those assumptions?", "How do these stay in line with the security context you set during design?"],
                             "rationale":  "Every product assumes the surrounding environment will provide some protection. If users are not told what those assumptions are, the protection may be missing. Stating the expected measures lets the operator check its environment against them."
                         },
                         {
                             "id":  "SG3",
                             "elementId":  "SG",
                             "theme":  "sdl",
                             "code":  "SG-3",
                             "title":  "Security hardening guidelines",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Hardening guidelines from the supplier show users how to configure the product securely.",
                             "promptQuestions":  ["What hardening guidance do you give customers?", "How do you test that the hardening steps work without breaking the product?", "Show me the hardening guide for your current release."],
                             "rationale":  "A product in its default configuration is rarely as secure as it can be. Hardening guidelines let an operator close that gap, and in OT this is often the most practical security improvement available."
                         },
                         {
                             "id":  "SG4",
                             "elementId":  "SG",
                             "theme":  "sdl",
                             "code":  "SG-4",
                             "title":  "Secure disposal guidelines",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The supplier tells users how to dispose of the product securely, so that retiring it does not leak sensitive data.",
                             "promptQuestions":  ["What do you tell customers to do with a unit they are taking out of service?", "How can a customer wipe configuration and credentials from the product?", "How do you check that the wiping steps remove everything sensitive?"],
                             "rationale":  "Equipment retired without proper disposal still holds configuration, credentials and data useful to an attacker."
                         },
                         {
                             "id":  "SG5",
                             "elementId":  "SG",
                             "theme":  "sdl",
                             "code":  "SG-5",
                             "title":  "Secure operation guidelines",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Once the product is in service, operators have guidance from the supplier on running it securely.",
                             "promptQuestions":  ["What guidance do you give operators for running the product securely day to day?", "Which routine operating tasks does that guidance cover?", "How do you update it when you learn of a new risk in service?"],
                             "rationale":  "A securely built product can still be operated insecurely. Operating guidance helps the operator keep the product secure in day-to-day service as well as at installation."
                         },
                         {
                             "id":  "SG6",
                             "elementId":  "SG",
                             "theme":  "sdl",
                             "code":  "SG-6",
                             "title":  "Account management guidelines",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The supplier provides guidance on managing the product\u0027s user accounts and roles.",
                             "promptQuestions":  ["What do you tell customers about default accounts and passwords?", "How does your guidance help a site avoid shared logins?", "How do you advise customers to set up roles for different staff?"],
                             "rationale":  "Default and unmanaged accounts are a common way into otherwise sound products. Account management guidance helps operators avoid the shared and standing credentials that are common in OT."
                         },
                         {
                             "id":  "SG7",
                             "elementId":  "SG",
                             "theme":  "sdl",
                             "code":  "SG-7",
                             "title":  "Documentation review",
                             "evidencePrompt":  "Record the documented process, the evidence that it is followed, and why you chose this maturity level.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The user documentation is reviewed to confirm that its security guidance is accurate and complete.",
                             "promptQuestions":  ["Who reviews the security content of your user documentation?", "When is the documentation checked against a new release?", "Tell me about an error a review found in your security guidance."],
                             "rationale":  "Wrong or incomplete security guidance misleads the users who are trying to follow it."
                         }
                     ],
    "achievedScale":  {
                          "_note":  "ONE control per requirement. Consultant picks one value. \u0027not-met\u0027 is the bottom of the scale; ML1-4 are increasing maturity; \u0027unknown\u0027 and \u0027na\u0027 are non-scoring states shown alongside.",
                          "ordered":  [
                                          {
                                              "value":  "not-met",
                                              "label":  "Not met",
                                              "short":  "Not met",
                                              "scored":  true,
                                              "rank":  0
                                          },
                                          {
                                              "value":  "ML1",
                                              "label":  "ML1",
                                              "short":  "ML1 · ad hoc",
                                              "scored":  true,
                                              "rank":  1
                                          },
                                          {
                                              "value":  "ML2",
                                              "label":  "ML2",
                                              "short":  "ML2 · documented",
                                              "scored":  true,
                                              "rank":  2
                                          },
                                          {
                                              "value":  "ML3",
                                              "label":  "ML3",
                                              "short":  "ML3 · practised",
                                              "scored":  true,
                                              "rank":  3
                                          },
                                          {
                                              "value":  "ML4",
                                              "label":  "ML4",
                                              "short":  "ML4 · improving",
                                              "scored":  true,
                                              "rank":  4
                                          }
                                      ],
                          "nonScoring":  [
                                             {
                                                 "value":  "unknown",
                                                 "label":  "Unknown",
                                                 "effect":  "reduces coverage + confidence; not scored"
                                             },
                                             {
                                                 "value":  "na",
                                                 "label":  "N/A",
                                                 "effect":  "excluded from score and coverage"
                                             }
                                         ]
                      },
    "targetOverlay":  {
                          "enabled":  false,
                          "_note":  "Optional. Off by default. When enabled, each requirement gains an optional target ML. When off, the report shows the achieved-ML profile only.",
                          "targetScale":  [
                                              "ML1",
                                              "ML2",
                                              "ML3",
                                              "ML4"
                                          ]
                      },
    "_contentNote":  "47 requirements across 8 practices, verified from the standard. Paraphrased hint (what it is) and rationale (why it matters) on each; verbatimText and otLens empty for population from the licensed standard. Supplier-side instrument; pairs with the supplier-advisory references.",
    "_relatedWork":  "Designed to sit alongside the supplier discovery references and question banks as the scored core of the supplier-evaluation toolkit. Also the authoritative target for \u0027secure development\u0027 cross-references currently pointing loosely at 2-1 ORG 2.3 (CAF A4.b, NIS2 measure (e)).",
    "seriesContext":  "ISA/IEC 62443 is a series of standards divided according to who is responsible for what. This part, 62443-4-1, covers the product supplier and the development process behind a product. Its companion 62443-4-2 covers the security capabilities of the product itself, and the 3-x parts cover the system built from those products."
};
