/* Copyright (c) 2026 SolutionsPT. All rights reserved. Proprietary and confidential; licensed use only, see LICENCE.txt. */
// AUTO-GENERATED from data/instruments/iec-62443-2-1-2024/instrument.json - do not edit; edit the .json then re-run scripts/build-data.ps1
window.App = window.App || {};
window.App.Data = window.App.Data || {};
window.App.Data.instruments = window.App.Data.instruments || {};
window.App.Data.instruments["iec-62443-2-1-2024"] = window.App.Data.instruments["iec-62443-2-1-2024"] || {};
window.App.Data.instruments["iec-62443-2-1-2024"].instrument = {
    "id":  "iec-62443-2-1-2024",
    "display":  {
                    "standardRef":  "ISA/IEC 62443-2-1:2024",
                    "elementNoun":  "Security Program Element",
                    "elementNounTitle":  "Security Program Element",
                    "elementNounPlural":  "Security Program Elements",
                    "requirementNoun":  "Security Program Requirement",
                    "programmeNoun":  "security programme"
                },
    "title":  "ISA/IEC 62443-2-1:2024 Security Program Assessment",
    "framework":  "ISA/IEC 62443-2-1",
    "edition":  "2024",
    "family":  "iec-62443",
    "contentVersion":  "1.0.0",
    "scoringFamily":  "program-maturity-ml",
    "scoringProfileRef":  "program-maturity-ml",
    "targetDimension":  "site",
    "targetDimensionLabel":  "Site",
    "status":  "active",
    "framing":  "ISA/IEC 62443-2-1:2024 sets out Security Program Requirements (SPRs) for IACS asset owners, grouped into Security Program Elements (SPEs). Each requirement is assessed at a maturity level from ML1 to ML4, and the level required for each one is chosen according to risk. The 2024 edition replaces the CSMS structure of the 2010 edition with a maturity-based security programme.",
    "sourceNote":  "The Security Program Element structure, the requirement codes and the maturity model follow ISA/IEC 62443-2-1:2024, which is held under a single-user licence. Hints, rationales, evidence prompts and ML anchors are paraphrased and do not reproduce the text of the standard. Source: ISA/IEC 62443-2-1:2024 (copyright IEC).",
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
                                             "anchor":  "The ML2 process is actively practised on the IACS, and there is evidence that it is performed consistently over time.",
                                             "shortAnchor":  "Documented process actively practised on the IACS, repeatable over time.",
                                             "readAs":  "actively practised on the IACS",
                                             "glossary":  "The documented process is practised on the industrial automation and control system, with evidence that it is performed consistently over time."
                                         },
                                         {
                                             "id":  "ML4",
                                             "name":  "Improving",
                                             "anchor":  "Process metrics show that the process is effective or that its performance is improving. The programme improves the process through technical, procedural or management changes.",
                                             "shortAnchor":  "Measured with metrics and improved over time.",
                                             "readAs":  "metrics-driven improvement",
                                             "glossary":  "The process is measured, and the measurements are used to improve it."
                                         }
                                     ],
                          "_display":  "Show these full definitions ONCE in a help/reference panel, not inline on every requirement. The per-requirement selector uses achievedScale.ordered[].short labels only."
                      },
    "elements":  [
                     {
                         "id":  "SPE1",
                         "name":  "Organizational security measures",
                         "themes":  [
                                        "ORG"
                                    ],
                         "summary":  "Organisational processes give security named owners and keep the programme running. They include governance, roles, risk handling, personnel security, training, the supply chain and physical access."
                     },
                     {
                         "id":  "SPE2",
                         "name":  "Configuration management",
                         "themes":  [
                                        "CM"
                                    ],
                         "summary":  "Knowing and controlling the IACS configuration depends on an accurate asset inventory, current infrastructure documentation, defined configuration settings and change control."
                     },
                     {
                         "id":  "SPE3",
                         "name":  "Network and communications security",
                         "themes":  [
                                        "NET"
                                    ],
                         "summary":  "The requirements here deal with segmenting the IACS network and protecting its communications, including separation from non-IACS and safety networks, zone documentation, external connections, accessible services, wireless and remote access."
                     },
                     {
                         "id":  "SPE4",
                         "name":  "Component security",
                         "themes":  [
                                        "COMP"
                                    ],
                         "summary":  "Securing the components themselves takes hardening, control of portable media, malware protection and security patching that works in an OT environment."
                     },
                     {
                         "id":  "SPE5",
                         "name":  "Data security",
                         "themes":  [
                                        "DATA"
                                    ],
                         "summary":  "Data important to the IACS needs protecting. The requirements cover classification, confidentiality, integrity, safety-related configuration data, retention and the use of cryptography."
                     },
                     {
                         "id":  "SPE6",
                         "name":  "User access control",
                         "themes":  [
                                        "USER"
                                    ],
                         "summary":  "Controlling access to the IACS by people and systems involves identities and their lifecycle, authentication with MFA, least privilege, sessions, and authorisation with separation of duties."
                     },
                     {
                         "id":  "SPE7",
                         "name":  "Event and incident management",
                         "themes":  [
                                        "EVENT"
                                    ],
                         "summary":  "This element deals with detecting, recording and acting on events, through event reporting, logging and log access, event analysis, incident response and vulnerability handling."
                     },
                     {
                         "id":  "SPE8",
                         "name":  "System integrity and availability",
                         "themes":  [
                                        "AVAIL"
                                    ],
                         "summary":  "The IACS has to keep running and be recoverable. That rests on continuity planning, resource availability, safe failure states and backups that are verified and can be restored."
                     }
                 ],
    "themeNames":  {
                       "ORG":  "Organizational security measures",
                       "CM":  "Configuration management",
                       "NET":  "Network and communications security",
                       "COMP":  "Component security",
                       "DATA":  "Data security",
                       "USER":  "User access control",
                       "EVENT":  "Event and incident management",
                       "AVAIL":  "System integrity and availability"
                   },
    "requirements":  [
                         {
                             "id":  "ORG1.1",
                             "elementId":  "SPE1",
                             "theme":  "ORG",
                             "code":  "ORG 1.1",
                             "title":  "Information security management system (ISMS)",
                             "evidencePrompt":  "Record whether an ISMS exists and its documented scope, and check whether that scope includes the IACS. Record how the security programme and the ISMS are coordinated where they share interfaces or, if there is no ISMS, how the programme carries the equivalent management processes. Base the ML on how deliberately that coordination is set up and maintained.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "Assess how the programme and the ISMS are coordinated. A certificate on its own proves little. Check that the IACS sits inside a management system with an owned scope, roles and a review cycle, and that the interfaces it shares with corporate IT are managed jointly.",
                                            "gotchas":  "A corporate ISO/IEC 27001 ISMS often excludes the OT environment from its scope, so \"yes, we have an ISMS\" can hide an IACS that no management system covers. The standard\u0027s Annex A cross-references point to ISO/IEC 27001:2013, so mapping to a current 27001:2022 ISMS has to be done by hand."
                                        },
                             "allowNA":  true,
                             "hint":  "The asset owner lines its IACS security programme up with any ISMS it already runs, often ISO/IEC 27001: scope, ownership, review cycles and shared points such as firewalls, the DMZ and remote access. With no ISMS, the programme runs those management processes itself.",
                             "promptQuestions":  ["How does your OT security programme relate to the ISMS that IT runs?", "Where does your ISMS scope stop, and how was the line around the control system drawn?", "Who sets the rules for shared points such as the DMZ, firewalls and remote access?"],
                             "rationale":  "This requirement links OT security to the management system the organisation already runs. Done well, it keeps the programme from duplicating or contradicting the ISMS and gives IT and OT an agreed interface. Without it, the plant either sits outside the ISMS altogether or is governed by IT rules written without availability and safety in mind."
                         },
                         {
                             "id":  "ORG1.2",
                             "elementId":  "SPE1",
                             "theme":  "ORG",
                             "code":  "ORG 1.2",
                             "title":  "Background checks",
                             "evidencePrompt":  "Record the vetting policy and evidence that it is applied to contractors and vendor staff as well as employees. Check whether checks are done before access is granted and how third-party staff are covered. Base the ML on how consistently and how early vetting is done for everyone with access.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Anyone who will get access to the IACS is vetted first: employees, contractors, subcontractors, consultants and supplier staff. Where the law allows, vetting covers identity checks and criminal record checks.",
                             "promptQuestions":  ["What checks does someone go through before they get access to the control system?", "How do you vet contractor and vendor staff who are employed by someone else?", "Walk me through the vetting for the most recent contractor given access."],
                             "rationale":  "Most OT compromise starts with legitimate access, so the choice of who is allowed near the plant matters as much as any technical control. Vendors and contractors often get the deepest access with the least scrutiny, and background checks are meant to close that gap."
                         },
                         {
                             "id":  "ORG1.3",
                             "elementId":  "SPE1",
                             "theme":  "ORG",
                             "code":  "ORG 1.3",
                             "title":  "Security roles and responsibilities",
                             "evidencePrompt":  "Record the documented security roles and who holds them, and check that each person is competent for the role. Record how responsibilities extend to third parties. Base the ML on whether roles are named, understood and kept up to date.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Each security responsibility is written down and given to a named person, employee or third party, who is qualified to carry it.",
                             "promptQuestions":  ["Which roles carry OT security duties, and who holds each one today?", "How do you decide someone is competent to take on a security role?", "Which security duties sit with third parties, and how are they made clear to them?"],
                             "rationale":  "When roles are vague, OT security comes down to whatever one committed engineer does, and it lapses when that person leaves. Assigned responsibilities keep the programme running through staff turnover and shift changes."
                         },
                         {
                             "id":  "ORG1.4",
                             "elementId":  "SPE1",
                             "theme":  "ORG",
                             "code":  "ORG 1.4",
                             "title":  "Security awareness training",
                             "evidencePrompt":  "Record the awareness training content, its audience and how often it is refreshed, with records showing that contractors and vendor staff take part. Base the ML on coverage, how current the training is and whether completion is tracked.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "All staff who work on the IACS, contractors and vendor staff included, get general cyber security awareness training, repeated on a set schedule.",
                             "promptQuestions":  ["Who receives your cyber security awareness training, and how often is it repeated?", "How do contractors and vendor staff receive this training?", "How do you know who has completed it and who is overdue?"],
                             "rationale":  "Awareness training is the cheapest control that reaches the most people. In OT those people include contractors and operators, who are frequent targets of phishing and social engineering. One-off or IT-only training leaves the plant floor exposed."
                         },
                         {
                             "id":  "ORG1.5",
                             "elementId":  "SPE1",
                             "theme":  "ORG",
                             "code":  "ORG 1.5",
                             "title":  "Security responsibilities training",
                             "evidencePrompt":  "Record the role-specific training provided or accepted for each IACS security responsibility, and check that it matches the roles defined under ORG 1.3. Base the ML on whether people are trained for the duties they hold and how that is checked.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "On top of general awareness, people are trained for the specific IACS security duties their role carries, or training they already hold is formally accepted.",
                             "promptQuestions":  ["How does security training differ between operators, engineers and maintenance staff?", "When someone arrives with existing qualifications, how do you decide whether to accept them?", "Show me the training record for someone who holds a named security role."],
                             "rationale":  "An operator, an engineer and a vendor technician each need different security skills, and general awareness training does not provide them."
                         },
                         {
                             "id":  "ORG1.6",
                             "elementId":  "SPE1",
                             "theme":  "ORG",
                             "code":  "ORG 1.6",
                             "title":  "Supply chain security",
                             "evidencePrompt":  "Record the security requirements set for suppliers and where they appear, such as contracts, RFQs and purchase orders, and check whether suppliers must pass them on to their own suppliers. Base the ML on how consistently requirements are set and whether supplier conformance is followed up.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Suppliers of products and services are given cyber security requirements by the asset owner. Where possible, those suppliers must also pass equivalent requirements on to their own suppliers.",
                             "promptQuestions":  ["Where do your security requirements for suppliers appear, for example in contracts or purchase orders?", "How do you find out whether a supplier\u0027s own suppliers are held to similar requirements?", "Can you walk me through how security was covered in a recent purchase?"],
                             "rationale":  "Most OT equipment, and much of its maintenance, comes through a supply chain the asset owner does not control, so the requirements placed on that chain set the level of protection. Passing requirements down matters because the risk often sits two or three tiers away, with a sub-supplier the owner never deals with."
                         },
                         {
                             "id":  "ORG2.1",
                             "elementId":  "SPE1",
                             "theme":  "ORG",
                             "code":  "ORG 2.1",
                             "title":  "Security risk mitigation",
                             "evidencePrompt":  "Record the risk method, a current risk register or equivalent, the defined tolerable risk level, and evidence that risks above it are being treated. Base the ML on whether risk management is a repeated, current practice or a one-off document.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "IACS cyber security risks are identified, recorded and treated against a tolerable risk level the asset owner has defined. Any risk above that level is acted on.",
                             "promptQuestions":  ["How do you decide what level of cyber risk is tolerable for the plant?", "What happens when a risk comes out above that level?", "Walk me through a recent risk that was raised and how it was treated."],
                             "rationale":  "The rest of the programme exists to reduce risk, and without an owned method for judging what is tolerable, control decisions become arbitrary. In OT the tolerable level has to account for safety and availability as well as data loss, which sets it apart from an IT risk register."
                         },
                         {
                             "id":  "ORG2.2",
                             "elementId":  "SPE1",
                             "theme":  "ORG",
                             "code":  "ORG 2.2",
                             "title":  "Processes for discovery of security anomalies",
                             "evidencePrompt":  "Record how and how often anomaly discovery is done, covering unauthorised components, unexpected traffic and undocumented vulnerabilities, with examples of findings and the follow-up. Base the ML on whether discovery is scheduled and its findings acted on.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "At regular intervals the asset owner searches, by hand or with tools, for anomalies such as undocumented or unauthorised devices and software, unexpected network traffic and new vulnerabilities.",
                             "promptQuestions":  ["How do you find devices or software on the control network that nobody recorded?", "How often is that search done, and who does it?", "Tell me about the last thing a search turned up and what happened next."],
                             "rationale":  "OT environments drift. Rogue laptops, forgotten remote links and equipment added without record go unseen unless someone looks for them. Regular discovery finds the difference between the documented system and the real one before an attacker does."
                         },
                         {
                             "id":  "ORG2.3",
                             "elementId":  "SPE1",
                             "theme":  "ORG",
                             "code":  "ORG 2.3",
                             "title":  "Secure development and support",
                             "evidencePrompt":  "Record whether a secure development lifecycle exists for in-house development and support, and how it is applied. Where development is outsourced, record how the requirement is placed on suppliers. Base the ML on how formal the lifecycle is and how consistently it is followed.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Systems and components the asset owner develops or supports itself follow a secure development lifecycle. It expects the same of systems and components it buys in.",
                             "promptQuestions":  ["What software, scripts or integrations do your own teams build or maintain for the control system?", "How is security handled when that work is designed, tested and changed?", "How do you require the same of suppliers who develop for you?"],
                             "rationale":  "Where the asset owner develops or maintains its own IACS software, it faces the same secure development weaknesses as vendors do. A defined lifecycle stops locally built tools and integrations becoming the easiest way in."
                         },
                         {
                             "id":  "ORG2.4",
                             "elementId":  "SPE1",
                             "theme":  "ORG",
                             "code":  "ORG 2.4",
                             "title":  "SP reviews",
                             "evidencePrompt":  "Record how often the programme is reviewed, what the review covers and the improvements made as a result. Base the ML on whether reviews are regular and thorough and whether their actions are closed.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The security programme is reviewed on a schedule: is it being followed, do its controls still meet the security requirements, and has it kept pace with changes in the organisation, technology and threats? Findings are used to improve it.",
                             "promptQuestions":  ["How often is the security programme reviewed, and who takes part?", "How do changes in threats or technology find their way into the programme?", "What changed as a result of the last review?"],
                             "rationale":  "A programme that is never reviewed falls behind as the plant, the organisation and the threats change. Periodic review keeps the documentation in line with what happens on site and stops maturity slipping back unnoticed."
                         },
                         {
                             "id":  "ORG3.1",
                             "elementId":  "SPE1",
                             "theme":  "ORG",
                             "code":  "ORG 3.1",
                             "title":  "Physical access control",
                             "evidencePrompt":  "Record how physical access to IACS areas, equipment and cabling is controlled and monitored, and check that it reflects the assessed risk. Base the ML on whether physical controls are defined, enforced and matched to the sensitivity of what they protect.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Physical access to IACS facilities, equipment and cabling is controlled to a level that meets the asset owner\u0027s risk targets.",
                             "promptQuestions":  ["How do you control who can get to control rooms, cabinets and network equipment?", "How are cable runs and field equipment outside locked rooms protected?", "How was the level of physical protection matched to the risk of each area?"],
                             "rationale":  "In OT, physical access usually means full access. A USB port, a console, a spare switch port or an exposed cable run can bypass segmentation and authentication altogether. Controlling who can reach the equipment is one of the most effective protections available."
                         },
                         {
                             "id":  "CM1.1",
                             "elementId":  "SPE2",
                             "theme":  "CM",
                             "code":  "CM 1.1",
                             "title":  "Asset inventory baseline",
                             "evidencePrompt":  "Record the inventory and how it is maintained, and test its completeness against what is on the network. Base the ML on accuracy, coverage and whether the baseline is kept current as the system changes.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "An inventory baseline covers every IACS device, hardware and software component, protocol and open port, and is maintained for the life of the system. It records owner, make, model, versions, serial numbers and network details.",
                             "promptQuestions":  ["How is your asset inventory built and kept up to date?", "How do you know it matches what is on the network?", "Pick a device on the network and show me its entry."],
                             "rationale":  "Patching, segmentation, incident response and most other parts of the programme depend on the asset inventory. In OT it is also the hardest thing to get right, because legacy equipment, undocumented additions and passive-only visibility all get in the way of a complete record."
                         },
                         {
                             "id":  "CM1.2",
                             "elementId":  "SPE2",
                             "theme":  "CM",
                             "code":  "CM 1.2",
                             "title":  "Infrastructure drawings/documentation",
                             "evidencePrompt":  "Record the current drawings and documentation and check them against the real topology. Base the ML on how accurate they are and how well they are maintained, especially after changes.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Up-to-date drawings and documents show how every IACS device and software component is connected, physically and logically, and they match the system as it runs today.",
                             "promptQuestions":  ["Where are your current network drawings kept, and who updates them?", "How do drawings get updated after a change on site?", "When were the drawings last checked against the live network?"],
                             "rationale":  "Out-of-date network diagrams can be worse than none, because people rely on them during an incident when there is no time to check. Accurate connectivity documentation lets staff make segmentation decisions and respond to incidents under pressure."
                         },
                         {
                             "id":  "CM1.3",
                             "elementId":  "SPE2",
                             "theme":  "CM",
                             "code":  "CM 1.3",
                             "title":  "Configuration settings",
                             "evidencePrompt":  "Record the documented configuration baselines and the process for checking running systems against them. Base the ML on whether the checks are routine and whether drift is found and corrected.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Configuration settings for IACS devices and applications are documented, and running configurations are compared with that record to spot drift or tampering.",
                             "promptQuestions":  ["Where are the intended settings for your controllers, HMIs and network devices recorded?", "How do you check that running configurations still match the record?", "Tell me about a time a difference was found and how it was handled."],
                             "rationale":  "Configuration that is undocumented and unchecked is where drift and compromise both go unnoticed. Comparing live settings with a documented baseline gives evidence that a system is configured as intended."
                         },
                         {
                             "id":  "CM1.4",
                             "elementId":  "SPE2",
                             "theme":  "CM",
                             "code":  "CM 1.4",
                             "title":  "Change control",
                             "evidencePrompt":  "Record the change control workflow and records of changes that went through it, and check whether separation of duties is applied. Base the ML on how consistently changes are authorised, validated and documented.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Any change to the configuration baseline, drawings or documentation, revision and patch levels included, goes through change control to be authorised, validated and approved. Good practice is for different people to make, check and approve each change.",
                             "promptQuestions":  ["Walk me through how a change to the control system gets approved.", "How are making, checking and approving a change split between people?", "Show me a recent change record that included a patch or revision update."],
                             "rationale":  "Uncontrolled change is the most common way an OT system moves away from its known good state, whether the change is well meant or malicious. Change control keeps the inventory, drawings and baselines accurate over time."
                         },
                         {
                             "id":  "NET1.1",
                             "elementId":  "SPE3",
                             "theme":  "NET",
                             "code":  "NET 1.1",
                             "title":  "Segmentation from non-IACS zones",
                             "evidencePrompt":  "Record how the IACS is segmented from non-IACS zones, which interconnections exist and the justification for each. Base the ML on how few, how well documented and how well enforced the interconnections are.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The IACS is separated from networks that are not part of it, and connections between them are cut to the fewest the operation needs, within tolerable risk.",
                             "promptQuestions":  ["What connections exist between the control system and the business network or anything else outside it?", "How is each connection justified, and who agreed it?", "When was a connection last removed or refused, and why?"],
                             "rationale":  "Most external threats have to cross the IT/OT boundary, so a small number of controlled, well-understood interconnections is one of the strongest protections available. On a flat or loosely connected network, an attacker who gets in anywhere has a clear path to the process."
                         },
                         {
                             "id":  "NET1.2",
                             "elementId":  "SPE3",
                             "theme":  "NET",
                             "code":  "NET 1.2",
                             "title":  "Documentation of zones and network zone interconnections",
                             "evidencePrompt":  "Record the zone and conduit baseline with its risk and trust designations, and check it against the deployed architecture. Base the ML on how complete, accurate and well maintained that baseline is.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "A baseline record lists all IACS zones and the conduits or links between them, with the risk of each and whether each is treated as trusted or untrusted.",
                             "promptQuestions":  ["How have you divided the control system into zones?", "Which links between zones do you treat as untrusted, and on what basis?", "How is the zone record kept in step with the network as built?"],
                             "rationale":  "Zones and conduits protect the IACS only if the asset owner knows where they are and which can be relied on. Recording the trust designation of each interconnection shows where an attacker could move and where monitoring is needed."
                         },
                         {
                             "id":  "NET1.3",
                             "elementId":  "SPE3",
                             "theme":  "NET",
                             "code":  "NET 1.3",
                             "title":  "Network segmentation from safety systems",
                             "evidencePrompt":  "Record how the safety system network is separated from other networks and how the separation is enforced and verified. Flag any path by which a non-safety device could affect the SIS. Base the ML on the strength of the separation and the assurance behind it. Mark not applicable if there is no safety system network.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "If there is a safety system network, it is protected from interference by non-safety networks and devices, so faults and attacks on ordinary networks cannot reach the safety instrumented systems.",
                             "promptQuestions":  ["How is your safety system network separated from the control and business networks?", "Which non-safety devices can communicate with the SIS, and why?", "How have you checked that the separation holds in practice?"],
                             "rationale":  "Safety systems are the last protection before physical harm. A path from a compromised control or business network to the safety system turns a possible outage into a possible injury. Interference can be dangerous even when nobody intends harm."
                         },
                         {
                             "id":  "NET1.4",
                             "elementId":  "SPE3",
                             "theme":  "NET",
                             "code":  "NET 1.4",
                             "title":  "Network autonomy",
                             "evidencePrompt":  "Record how the IACS behaves when isolated from external networks and whether it keeps to the intended operating modes. Base the ML on how well autonomy is designed, tested and understood.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "When cut off from external networks, the IACS keeps working as designed. Depending on the design, that means normal running, restricted operation, a safe shutdown or a fail-safe state.",
                             "promptQuestions":  ["What happens to the plant if the link to the business network is cut?", "Which functions depend on systems outside the control network?", "Tell me about the last time the plant ran isolated, in a test or for real."],
                             "rationale":  "Disconnection is one of the most effective responses to an active attack, but it is only available if the process keeps running without the external connection. Building autonomy into the design keeps that option open."
                         },
                         {
                             "id":  "NET1.5",
                             "elementId":  "SPE3",
                             "theme":  "NET",
                             "code":  "NET 1.5",
                             "title":  "Network disconnection from external networks",
                             "evidencePrompt":  "Record the means and procedure for disconnecting from external networks, who can trigger it and in what circumstances. Base the ML on whether the capability is defined, rehearsed and ready to use.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The asset owner can disconnect the IACS from external networks when a threat is confirmed or suspected, to protect either the IACS or the networks it connects to.",
                             "promptQuestions":  ["If you suspected an attack, how would you disconnect the control system from outside networks?", "Who can make that decision, especially out of hours?", "When was disconnection last rehearsed?"],
                             "rationale":  "During an attack, cutting external connections cleanly can keep an incident contained. This works only if the mechanism exists, people know about it and it can be used quickly."
                         },
                         {
                             "id":  "NET1.6",
                             "elementId":  "SPE3",
                             "theme":  "NET",
                             "code":  "NET 1.6",
                             "title":  "Internal network access control",
                             "evidencePrompt":  "Record how communication between internal segments is controlled and how its risks are assessed and treated. Base the ML on how deliberately internal flows are restricted and reviewed.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Risks from traffic between segments inside the IACS are identified, recorded and treated against a tolerable level, in the same way as risks at the external boundary.",
                             "promptQuestions":  ["How is traffic between segments inside the control network controlled?", "How do you assess the risk of a new internal flow before allowing it?", "Show me how one internal flow was assessed and restricted."],
                             "rationale":  "Once an attacker is inside, internal segmentation stops one compromised device giving access to the whole plant. Managing internal flows as risks, with no implicit trust, limits lateral movement."
                         },
                         {
                             "id":  "NET1.7",
                             "elementId":  "SPE3",
                             "theme":  "NET",
                             "code":  "NET 1.7",
                             "title":  "Network accessible services",
                             "evidencePrompt":  "Record how network-accessible services are inventoried and protected from unauthorised access. Base the ML on how well the exposure is understood and controlled.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The asset owner knows which services can be reached over the network and protects them from unauthorised network access.",
                             "promptQuestions":  ["How do you find out which services are listening on your control system devices?", "How is access to those services limited to authorised users and systems?", "What did you do the last time an unexpected service turned up?"],
                             "rationale":  "Every exposed service is a possible way in, and OT systems collect listening services that nobody remembers enabling."
                         },
                         {
                             "id":  "NET1.8",
                             "elementId":  "SPE3",
                             "theme":  "NET",
                             "code":  "NET 1.8",
                             "title":  "User messaging",
                             "evidencePrompt":  "Record how messaging on IACS networks is prevented from carrying active or executable content. Base the ML on how consistently that restriction is applied.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Messages between users on IACS networks are prevented from carrying content that could be used to attack the IACS, such as attachments, links or scripts.",
                             "promptQuestions":  ["What messaging, such as email or chat, is available on the control network?", "How do you stop attachments, links or scripts reaching control system users?", "Show me what happens when someone sends an attachment to a control room workstation."],
                             "rationale":  "Messaging that can carry executable content becomes a delivery route for malware. On OT networks, where endpoints are fragile and slow to patch, that route is worth closing."
                         },
                         {
                             "id":  "NET1.9",
                             "elementId":  "SPE3",
                             "theme":  "NET",
                             "code":  "NET 1.9",
                             "title":  "Network time distribution",
                             "evidencePrompt":  "Record how time is sourced, distributed and protected across the IACS. Base the ML on how reliable and trustworthy the time source and distribution are.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Trusted time is distributed and kept in sync across the IACS, so logs from different systems line up and security functions that depend on time work.",
                             "promptQuestions":  ["Where does the control system get its time from?", "How is that time source protected against tampering or loss?", "How do you check that clocks across the plant agree?"],
                             "rationale":  "Without synchronised time, logs from different systems cannot be pieced together into an account of an incident, and time-dependent security functions fail."
                         },
                         {
                             "id":  "NET2.1",
                             "elementId":  "SPE3",
                             "theme":  "NET",
                             "code":  "NET 2.1",
                             "title":  "Wireless protocols",
                             "evidencePrompt":  "Record whether wireless is authorised, which protocols are allowed, and the documented baseline and security features for each. Where wireless is not used, record that. Base the ML on how deliberately wireless use is decided and documented.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The asset owner decides whether wireless may be used in the IACS and, if so, which industry-accepted protocols. Each allowed protocol is documented with its baseline configuration, data exchanged between segments and security features. Allowing no wireless is a valid outcome.",
                             "promptQuestions":  ["Who decides whether wireless is allowed in the control system, and what has been decided?", "Which wireless protocols are in use, and how did each come to be approved?", "For one approved protocol, walk me through its documented configuration and security settings."],
                             "rationale":  "Wireless removes the physical barrier that protects much of OT, so using it has to be a conscious, documented decision. Knowing which protocols are allowed is the starting point for securing or excluding them."
                         },
                         {
                             "id":  "NET2.2",
                             "elementId":  "SPE3",
                             "theme":  "NET",
                             "code":  "NET 2.2",
                             "title":  "Wireless network segmentation",
                             "evidencePrompt":  "Record how authorised wireless is segmented from other IACS segments. Base the ML on the strength of that separation. Mark not applicable if wireless is not authorised.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Authorised wireless is treated as a zone of its own and segmented from the other IACS network segments. Not applicable where wireless is not authorised.",
                             "promptQuestions":  ["How is your wireless network separated from the wired control network?", "What traffic is allowed to pass from wireless into other segments?", "Show me where the wireless zone appears on your network drawings."],
                             "rationale":  "Wireless can be reached from outside the site fence, so a wireless segment connected directly to control networks gives an attacker a way past physical and perimeter controls. Segmenting it contains that exposure."
                         },
                         {
                             "id":  "NET2.3",
                             "elementId":  "SPE3",
                             "theme":  "NET",
                             "code":  "NET 2.3",
                             "title":  "Wireless properties and addresses",
                             "evidencePrompt":  "Record how authorised wireless is configured to limit the information it exposes. Base the ML on how deliberately that hardening is applied. Mark not applicable if wireless is not authorised.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "If wireless is authorised, its settings and network addresses are chosen so they give an attacker as little useful information as possible.",
                             "promptQuestions":  ["How were your wireless network names and addresses chosen?", "What could someone outside the fence learn from your wireless network?", "Which default wireless settings were changed when it was set up?"],
                             "rationale":  "Wireless networks broadcast, so default names, revealing addresses and verbose configurations help anyone in range plan an attack."
                         },
                         {
                             "id":  "NET3.1",
                             "elementId":  "SPE3",
                             "theme":  "NET",
                             "code":  "NET 3.1",
                             "title":  "Remote access applications",
                             "evidencePrompt":  "Record which remote access applications are authorised and how that is enforced. Base the ML on how tightly the set of tools is controlled. Mark not applicable if remote access is not authorised.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Where remote access is used, only commonly accepted remote access applications that suit the purpose are allowed.",
                             "promptQuestions":  ["Which remote access tools are allowed into the control system?", "How do you stop a vendor bringing their own remote access tool?", "Who decides whether a new remote access application can be used?"],
                             "rationale":  "Remote access is one of the most common routes into OT, and each extra vendor tool adds to the risk. Limiting the applications in use is the first step in controlling the channel."
                         },
                         {
                             "id":  "NET3.2",
                             "elementId":  "SPE3",
                             "theme":  "NET",
                             "code":  "NET 3.2",
                             "title":  "Remote access connections",
                             "evidencePrompt":  "Record how remote connections are authorised, authenticated, encrypted, logged and monitored, and check the documentation for each connection. Base the ML on how completely and consistently these controls are applied. Mark not applicable if remote access is not authorised.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Every interactive remote connection, where remote access is used at all, is authorised, authenticated, encrypted, logged, monitored and documented. Each connection\u0027s record states its purpose, tools, encryption and authentication.",
                             "promptQuestions":  ["Walk me through what happens when a vendor needs to connect remotely.", "How are remote sessions watched while they run?", "Show me the record for one remote connection and the log of its last session."],
                             "rationale":  "Remote access lets an outside party operate on the plant, so each connection has to be accountable from end to end. Logging and monitoring let the asset owner supervise remote sessions and reconstruct them later."
                         },
                         {
                             "id":  "NET3.3",
                             "elementId":  "SPE3",
                             "theme":  "NET",
                             "code":  "NET 3.3",
                             "title":  "Remote access termination",
                             "evidencePrompt":  "Record the inactivity timeout for remote sessions and how it is enforced. Base the ML on whether sessions are reliably ended automatically. Mark not applicable if remote access is not authorised.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Interactive remote sessions close automatically after a set period of inactivity. Applies only where remote access is used.",
                             "promptQuestions":  ["How long can a remote session sit idle before it is closed?", "Where is that timeout set, and can users override it?", "Which remote connections, if any, are exempt from the timeout?"],
                             "rationale":  "An idle remote session is an unattended way in, and OT sessions are often left connected for convenience. Ending them automatically closes that gap without relying on people to remember."
                         },
                         {
                             "id":  "COMP1.1",
                             "elementId":  "SPE4",
                             "theme":  "COMP",
                             "code":  "COMP 1.1",
                             "title":  "Component hardening",
                             "evidencePrompt":  "Record the hardening standards used, evidence that they are applied before deployment, and how the hardened state is maintained and documented. Base the ML on how consistently hardening is applied and whether it survives maintenance.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Components are hardened before they go into the IACS and kept hardened for as long as they are in service. The hardening applied is documented.",
                             "promptQuestions":  ["What hardening is done to a new controller, PC or switch before it goes live?", "How do you stop hardening being undone during maintenance or vendor visits?", "Show me the hardening record for a recently installed component."],
                             "rationale":  "Each unused service, open port and default setting left in place is a possible way in, and OT components ship with many of them. Hardening each device, and keeping it hardened through maintenance, is one of the most direct protections available."
                         },
                         {
                             "id":  "COMP1.2",
                             "elementId":  "SPE4",
                             "theme":  "COMP",
                             "code":  "COMP 1.2",
                             "title":  "Dedicated portable media",
                             "evidencePrompt":  "Record the portable media policy and the technical controls that enforce approved and prohibited uses. Base the ML on how clearly and strictly media use is controlled.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The asset owner sets out which uses and functions of portable media, such as USB sticks, are approved in the IACS and which are prohibited.",
                             "promptQuestions":  ["What are USB sticks and other portable media allowed to be used for on the control system?", "Which uses are prohibited, and how is that enforced?", "What does an engineer do when they need to move a file onto the control network?"],
                             "rationale":  "USB sticks and other removable media have carried some of the most damaging OT infections because they cross air gaps that networks cannot. A clear policy on which media are allowed controls that route."
                         },
                         {
                             "id":  "COMP2.1",
                             "elementId":  "SPE4",
                             "theme":  "COMP",
                             "code":  "COMP 2.1",
                             "title":  "Malware free",
                             "evidencePrompt":  "Record how components and media are checked for malware before use, and the tools or process used. Base the ML on how consistently the check is done and recorded.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Before use in the IACS, components are checked for known malware, and so is any portable media whose use is authorised.",
                             "promptQuestions":  ["How is a new device or replacement part checked for malware before it is connected?", "How are portable media checked before use on the control system?", "Show me the record from the last check before a component went in."],
                             "rationale":  "Equipment and media can arrive already infected from a supplier, a staging area or a technician\u0027s laptop. Once inside the IACS, the infection is far harder and costlier to catch, so the check before use is the last cheap opportunity."
                         },
                         {
                             "id":  "COMP2.2",
                             "elementId":  "SPE4",
                             "theme":  "COMP",
                             "code":  "COMP 2.2",
                             "title":  "Malware protection",
                             "evidencePrompt":  "Record where malware protection is deployed, where it is not feasible and why, and what compensates for the gaps. Base the ML on coverage of the systems where it is feasible and how the rest are handled.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Malware protection is installed, kept running and maintained wherever a device can support it. Where it cannot, other measures make up for it.",
                             "promptQuestions":  ["Which systems run anti-malware, and which cannot?", "What protects the devices that cannot run it?", "How do you know the protection is still running on every host that has it?"],
                             "rationale":  "Anti-malware software is standard in IT but only partly usable in OT, where controllers and legacy hosts often cannot run it, so the aim is to protect what can be protected and record the gaps honestly."
                         },
                         {
                             "id":  "COMP2.3",
                             "elementId":  "SPE4",
                             "theme":  "COMP",
                             "code":  "COMP 2.3",
                             "title":  "Malware protection software validation and installation",
                             "evidencePrompt":  "Record how anti-malware updates are tested, approved and rolled out, and how quickly. Base the ML on whether updates are both controlled and current.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Updates to malware protection software and its signatures are tested for compatibility, approved, then installed promptly after release.",
                             "promptQuestions":  ["How are anti-malware signature and engine updates tested before they reach control system hosts?", "Who approves an update for installation?", "How long does an update usually take from release to installation?"],
                             "rationale":  "Signature and engine updates pushed straight onto OT hosts have caused outages of their own, so automatic updating without testing is unsafe. Out-of-date protection does little, so updates have to be both tested and timely."
                         },
                         {
                             "id":  "COMP3.1",
                             "elementId":  "SPE4",
                             "theme":  "COMP",
                             "code":  "COMP 3.1",
                             "title":  "Security patch authenticity/integrity",
                             "evidencePrompt":  "Record how the authenticity and integrity of patches are verified before installation. Base the ML on whether verification is routine and covers every patch.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Before a patch is installed, someone confirms where it came from and that it has not been altered on the way.",
                             "promptQuestions":  ["Where do you get your patches from?", "How do you confirm a patch is genuine and unaltered before it is installed?", "How is that check done for patches a vendor engineer brings on site?"],
                             "rationale":  "A patch is code with deep access, so a forged or altered patch leads directly to compromise."
                         },
                         {
                             "id":  "COMP3.2",
                             "elementId":  "SPE4",
                             "theme":  "COMP",
                             "code":  "COMP 3.2",
                             "title":  "Security patch validation and installation",
                             "evidencePrompt":  "Record the patch testing, approval and deployment process, typical timescales and how operational windows are used. Base the ML on how controlled and how current patching is.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Security patches are tested for compatibility, approved and installed in good time after release, with installation planned around operational windows.",
                             "promptQuestions":  ["Walk me through what happens between a security patch being released and it being installed.", "How do you test a patch before it goes onto the live system?", "What is the typical delay from release to installation, and what drives it?"],
                             "rationale":  "Patching a running plant can disrupt it, so patches have to be tested and scheduled. Leaving known vulnerable components unpatched indefinitely is also a hazard, so the patching process has to be both disciplined and timely."
                         },
                         {
                             "id":  "COMP3.3",
                             "elementId":  "SPE4",
                             "theme":  "COMP",
                             "code":  "COMP 3.3",
                             "title":  "Security patch status",
                             "evidencePrompt":  "Record how patch status is recorded and kept current for every component. Base the ML on how complete and current that record is.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "A current record shows the security patch status of every component: what is patched, what is not and what has been deferred.",
                             "promptQuestions":  ["How do you know the patch level of each component today?", "How are deferred patches recorded?", "Pick a controller or server and show me its current patch status."],
                             "rationale":  "The asset owner cannot judge its exposure without knowing each component\u0027s patch level. An up-to-date patch status record turns patching into a managed risk decision."
                         },
                         {
                             "id":  "COMP3.4",
                             "elementId":  "SPE4",
                             "theme":  "COMP",
                             "code":  "COMP 3.4",
                             "title":  "Security patching retention of security",
                             "evidencePrompt":  "Record how the security state of a component is checked after patching to confirm nothing was weakened. Base the ML on whether this check is routine.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "After a security patch is installed, the component is checked to confirm it is no less secure than before, for example that no services were switched back on and no hardening was reset.",
                             "promptQuestions":  ["What checks are done on a component after a patch goes on?", "What would tell you a patch had undone some of the hardening?", "Show me the post-patch check from a recent patch round."],
                             "rationale":  "Patches sometimes undo hardening or restore default settings, so a component can be weaker after a patch that was meant to fix it. A check after patching catches this."
                         },
                         {
                             "id":  "COMP3.5",
                             "elementId":  "SPE4",
                             "theme":  "COMP",
                             "code":  "COMP 3.5",
                             "title":  "Security patch mitigation",
                             "evidencePrompt":  "Record how the risk of not patching is assessed and how cases above the tolerable level are mitigated and recorded. Base the ML on whether decisions to defer are deliberate, justified and documented.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "When a patch will not be installed, the risk of leaving it out is assessed. If that risk is above the tolerable level, it is treated by other means and the treatment is documented.",
                             "promptQuestions":  ["How do you decide that a patch will not be installed?", "What do you put in place when the remaining risk is too high?", "Show me a recent deferred patch and the decision recorded for it."],
                             "rationale":  "Much of OT cannot be patched on a normal timetable, so the discipline lies in deciding, for each unpatched vulnerability, whether the remaining risk is acceptable and how to mitigate it if not. Deferrals that nobody records are how known vulnerabilities stay open for years."
                         },
                         {
                             "id":  "DATA1.1",
                             "elementId":  "SPE5",
                             "theme":  "DATA",
                             "code":  "DATA 1.1",
                             "title":  "Data classification",
                             "evidencePrompt":  "Record the data classification scheme and how IACS data has been classified under it. Base the ML on how complete the classification is and how consistently it is applied.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The site identifies all IACS data that needs protecting and gives each kind a classification based on how it must be protected.",
                             "promptQuestions":  ["How do you decide which control system data needs protecting, and at what level?", "How does your scheme treat data where tampering or loss matters more than disclosure?", "Show me how a recent set of data, such as controller backups, was classified."],
                             "rationale":  "Data cannot be protected in proportion to its value until someone has decided what matters and how much. In OT, classification has to consider the integrity and availability of operational and safety data as well as confidentiality, which IT-style schemes often overlook."
                         },
                         {
                             "id":  "DATA1.2",
                             "elementId":  "SPE5",
                             "theme":  "DATA",
                             "code":  "DATA 1.2",
                             "title":  "Data confidentiality",
                             "evidencePrompt":  "Record how confidentiality is protected for each classification of data. Base the ML on whether protection matches the classification and is applied consistently.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "IACS data is kept from disclosure to the degree its classification and the risk of it leaking call for.",
                             "promptQuestions":  ["How does protection differ between your classification levels?", "Where are network diagrams and control logic stored, and who can read them?", "Walk me through how a sensitive drawing was last shared with a contractor."],
                             "rationale":  "Some OT data, such as network diagrams, control logic and credentials, is exactly what an attacker needs to plan an attack."
                         },
                         {
                             "id":  "DATA1.3",
                             "elementId":  "SPE5",
                             "theme":  "DATA",
                             "code":  "DATA 1.3",
                             "title":  "Safety system configuration mode",
                             "evidencePrompt":  "Record how the safety configuration mode is controlled, who can enable it and when, and how the system is returned to its run state. Flag any way configuration could be changed with the mode disabled. Base the ML on the strength of that control. Mark not applicable if there are no safety systems.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Where there are safety systems, their configuration can be changed only while a configuration mode is switched on, and that mode is switched on only when a change is needed.",
                             "promptQuestions":  ["Who can put the safety system into configuration mode, and how do they do it?", "How do you confirm the system is back in its run state after a change?", "How have you checked that the configuration cannot be changed with the mode switched off?"],
                             "rationale":  "A safety system that can be reconfigured at any time can be pushed into a dangerous state, whether by an attacker or by mistake. Allowing changes only in a deliberately enabled mode protects safety directly."
                         },
                         {
                             "id":  "DATA1.4",
                             "elementId":  "SPE5",
                             "theme":  "DATA",
                             "code":  "DATA 1.4",
                             "title":  "Data retention policy",
                             "evidencePrompt":  "Record the retention policy, including purging, and how it is applied through the data lifecycle. Base the ML on whether retention and disposal are managed deliberately.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "How long IACS data is kept is managed at every stage of its life, and data that is no longer needed is purged securely.",
                             "promptQuestions":  ["How do you decide how long different kinds of control system data are kept?", "What happens to the data on a controller, HMI or disk when it is taken out of service?", "Show me a recent case where old data or equipment was disposed of."],
                             "rationale":  "Data kept indefinitely becomes a liability, and data purged carelessly can leak operational detail through decommissioned equipment and media. A retention policy puts both keeping and disposing of data under control."
                         },
                         {
                             "id":  "DATA1.5",
                             "elementId":  "SPE5",
                             "theme":  "DATA",
                             "code":  "DATA 1.5",
                             "title":  "Cryptographic mechanisms",
                             "evidencePrompt":  "Record where cryptographic mechanisms are used, whether they are current and accepted, and how OT constraints affected the choices. Base the ML on whether the mechanisms suit their use and are applied consistently.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Where the risk warrants it, the IACS uses widely accepted cryptography, chosen with the speed and compatibility limits of OT devices in mind.",
                             "promptQuestions":  ["Where in the control system do you use encryption or digital signatures today?", "How do you decide that a device or link needs cryptography?", "How do you find out when an algorithm you rely on is no longer accepted?"],
                             "rationale":  "Cryptography protects data and authenticates the parties to a connection. OT devices vary widely in what they can support, and forcing cryptography onto them can disrupt real-time behaviour. Accepted mechanisms should therefore be used where the device can support them and the risk calls for them."
                         },
                         {
                             "id":  "DATA1.6",
                             "elementId":  "SPE5",
                             "theme":  "DATA",
                             "code":  "DATA 1.6",
                             "title":  "Key management",
                             "evidencePrompt":  "Record how keys are generated, protected, rotated and retired. Base the ML on how disciplined key management is. Mark not applicable if keyed cryptography is not used.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Once keyed cryptography is approved for use, its keys are managed: how they are used, how they are protected and an enforced lifetime, following practice accepted in both industry and the security world.",
                             "promptQuestions":  ["Who looks after the cryptographic keys and certificates on your control systems?", "What stops a key being used beyond its set lifetime?", "Walk me through the last time a key or certificate was replaced."],
                             "rationale":  "Encryption is only as strong as its keys, and badly stored or never-rotated keys are a common failure that often goes unnoticed."
                         },
                         {
                             "id":  "DATA1.7",
                             "elementId":  "SPE5",
                             "theme":  "DATA",
                             "code":  "DATA 1.7",
                             "title":  "Data integrity",
                             "evidencePrompt":  "Record how the integrity of data at rest and in transit is protected and how tampering would be detected. Base the ML on coverage and on how well integrity is protected where it matters most.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "IACS data, both stored and moving across the network, is protected from being altered by electronic or physical means, to the degree the risks require. In OT this often matters more than secrecy.",
                             "promptQuestions":  ["Which data would do the most harm if it were altered, such as setpoints or logic?", "How would you know if a controller program had been changed without approval?", "How is data passing between controllers and HMIs protected from tampering?"],
                             "rationale":  "In control systems, altered data can drive wrong actions with physical consequences, so integrity often comes before confidentiality. Operators can trust what the system reports and does only if integrity is protected and tampering can be detected."
                         },
                         {
                             "id":  "USER1.1",
                             "elementId":  "SPE6",
                             "theme":  "USER",
                             "code":  "USER 1.1",
                             "title":  "User identity assignment",
                             "evidencePrompt":  "Record how identities are assigned to human users, software processes and devices. Base the ML on how consistently each one receives its own identity and how well identities are managed.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Every user of the IACS gets its own identifier, means of authentication and role specific to the IACS. Users here include software processes and devices as well as people.",
                             "promptQuestions":  ["How do people, services and devices get their identities on the control system?", "Where are shared or generic accounts still in use, and why?", "Show me the account list for one system and who each account belongs to."],
                             "rationale":  "Accountability starts with identity. OT has many shared and anonymous accounts that make it impossible to say who did what. Separate identities for people, services and devices are the basis for all access control."
                         },
                         {
                             "id":  "USER1.2",
                             "elementId":  "SPE6",
                             "theme":  "USER",
                             "code":  "USER 1.2",
                             "title":  "User identity removal",
                             "evidencePrompt":  "Record the joiner, mover and leaver process for IACS access and evidence that access is removed in practice, including for contractors and services. Base the ML on how promptly and reliably access is revoked.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "When a person, service or device no longer needs access, its identifiers, credentials, roles and rights are removed or disabled promptly.",
                             "promptQuestions":  ["What happens to someone\u0027s control system access when they leave or change job?", "How do you find contractor and vendor accounts that are no longer needed?", "Show me a recent leaver and when their IACS access was removed."],
                             "rationale":  "Orphaned accounts are a common way in, and OT environments often leave old operator, contractor and vendor accounts active long after they are needed."
                         },
                         {
                             "id":  "USER1.3",
                             "elementId":  "SPE6",
                             "theme":  "USER",
                             "code":  "USER 1.3",
                             "title":  "User identity persistence",
                             "evidencePrompt":  "Record how essential operational accounts are protected from automatic disabling while still being controlled. Base the ML on whether the trade-off between lockout controls and operational availability has been worked through.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Accounts and rights that essential operations rely on, such as operator logins, are set up so that no automatic rule disables them.",
                             "promptQuestions":  ["Which accounts does the process depend on to keep running?", "How are those accounts kept out of automatic disabling while still being controlled?", "What would happen if an operator account were disabled in the middle of a shift?"],
                             "rationale":  "Controls that disable accounts automatically can lock operators out at the worst moment, and in OT that is a safety and availability problem. This requirement protects the accounts the process cannot run without."
                         },
                         {
                             "id":  "USER1.4",
                             "elementId":  "SPE6",
                             "theme":  "USER",
                             "code":  "USER 1.4",
                             "title":  "Access rights assignment",
                             "evidencePrompt":  "Record how access rights are granted, reviewed periodically and removed. Base the ML on whether entitlement management is an ongoing practice with evidence behind it.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "A defined process governs how IACS access rights are given to and taken from roles and users, with reviews that keep each role\u0027s rights matched to what it needs.",
                             "promptQuestions":  ["Who approves a new access right on the control system?", "How often are access rights reviewed, and by whom?", "Show me the outcome of the last access review and what changed as a result."],
                             "rationale":  "Access builds up as people change jobs, and entitlements that are never reviewed grow beyond what people need. A regular assignment and review cycle keeps rights in line with current duties."
                         },
                         {
                             "id":  "USER1.5",
                             "elementId":  "SPE6",
                             "theme":  "USER",
                             "code":  "USER 1.5",
                             "title":  "Least privilege",
                             "evidencePrompt":  "Record how least privilege is applied and checked against the tasks each role performs. Base the ML on how tightly and how routinely privilege is kept to the minimum.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Each person, service and device holds only the access rights its assigned tasks need.",
                             "promptQuestions":  ["How do you decide what rights an operator role needs compared with an engineer?", "How do you check that accounts have not gathered more rights than their tasks need?", "Can you show me the rights held by one service account and what it uses them for?"],
                             "rationale":  "Excess access makes any compromise worse, and OT accounts often hold far more privilege than their tasks require."
                         },
                         {
                             "id":  "USER1.6",
                             "elementId":  "SPE6",
                             "theme":  "USER",
                             "code":  "USER 1.6",
                             "title":  "Software service authentication",
                             "evidencePrompt":  "Record how software services are identified and authenticated before they run. Base the ML on how consistently service authentication is enforced.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Software services are identified and authenticated before they are allowed to run.",
                             "promptQuestions":  ["How does a system tell a genuine service from one that has been swapped or added?", "How is service authentication handled on older hosts that cannot support it?", "Show me how one service on a server is checked before it starts."],
                             "rationale":  "An unauthenticated service lets malicious code pass itself off as a legitimate function."
                         },
                         {
                             "id":  "USER1.7",
                             "elementId":  "SPE6",
                             "theme":  "USER",
                             "code":  "USER 1.7",
                             "title":  "Software services interactive login rights",
                             "evidencePrompt":  "Record how interactive login is denied to service accounts. Base the ML on how consistently this is enforced across services.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Service accounts are barred from interactive login, so nobody can use one to open a session as a person.",
                             "promptQuestions":  ["How are your service accounts stopped from logging in interactively?", "How would you find out if someone had logged in with a service account?", "Show me the settings for one service account on an engineering workstation."],
                             "rationale":  "Service accounts with interactive login rights are a well-known way for attackers to gain a foothold under a trusted identity. Removing those rights closes that route."
                         },
                         {
                             "id":  "USER1.8",
                             "elementId":  "SPE6",
                             "theme":  "USER",
                             "code":  "USER 1.8",
                             "title":  "Human user authentication",
                             "evidencePrompt":  "Record which interfaces people can use and how each one authenticates them, including application and remote interfaces. Base the ML on how complete the authentication coverage is.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "People are identified and authenticated on every route into the IACS: device logins, application interfaces such as web services, file transfer or OPC, and remote desktop.",
                             "promptQuestions":  ["Which ways can someone reach the control system apart from the console login?", "How do your file transfer or OPC interfaces check who is connecting?", "Which interfaces, if any, allow access without a login?"],
                             "rationale":  "Every unauthenticated interface allows anonymous access, and OT systems expose many interfaces beyond the console login. Covering all of them is needed for full accountability."
                         },
                         {
                             "id":  "USER1.9",
                             "elementId":  "SPE6",
                             "theme":  "USER",
                             "code":  "USER 1.9",
                             "title":  "Multifactor authentication (MFA)",
                             "evidencePrompt":  "Record where MFA is used for remote interactive login and for devices in public areas. Base the ML on coverage of those entry points and the strength of the second factor.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Multifactor authentication is required for remote interactive logins to devices that support it, and for devices placed in publicly accessible areas.",
                             "promptQuestions":  ["How do people log in remotely to the control system today?", "Which remote access routes still rely on a password alone?", "How are logins handled on devices that members of the public can get to?"],
                             "rationale":  "Stolen single credentials do the most damage at remote and publicly reachable logins, and these are the points this requirement covers. MFA there makes a stolen password far less useful to an attacker."
                         },
                         {
                             "id":  "USER1.10",
                             "elementId":  "SPE6",
                             "theme":  "USER",
                             "code":  "USER 1.10",
                             "title":  "Mutual authentication",
                             "evidencePrompt":  "Record where mutual authentication is used for access to servers. Base the ML on how widely and how well it is applied.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Connections to server applications on IACS devices, web servers included, use mutual authentication: the server proves who it is to the client as well as the other way round.",
                             "promptQuestions":  ["Which IACS devices host web servers or other server applications?", "How does a client know it is talking to the genuine server?", "Where is one-way authentication still used, and why?"],
                             "rationale":  "With one-way authentication, a client can be fooled by an impostor server, which opens the way to interception and spoofing."
                         },
                         {
                             "id":  "USER1.11",
                             "elementId":  "SPE6",
                             "theme":  "USER",
                             "code":  "USER 1.11",
                             "title":  "Password protection",
                             "evidencePrompt":  "Record the password rules in force and where device limitations restrict them. Base the ML on how consistently strong password practice is applied across the systems in use.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Where passwords are used, rules on complexity, lifetime and reuse make them harder to compromise, as far as each OT device allows.",
                             "promptQuestions":  ["What password rules apply to your control system accounts?", "Which devices cannot meet those rules, and what do you do about them?", "When were the passwords on your controllers and network switches last changed?"],
                             "rationale":  "Passwords are still the norm in much of OT, including on devices with real limitations, so the practical aim is to make them as strong as each device allows. Weak, shared and never-changed passwords are among the most exploited weaknesses in OT."
                         },
                         {
                             "id":  "USER1.12",
                             "elementId":  "SPE6",
                             "theme":  "USER",
                             "code":  "USER 1.12",
                             "title":  "Shared and disclosed/compromised passwords",
                             "evidencePrompt":  "Record how shared passwords are managed and how disclosed or compromised passwords are handled and changed. Base the ML on whether the process exists and has been used.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "There is a process for managing shared passwords, and for changing and containing any password that has been disclosed or compromised.",
                             "promptQuestions":  ["Which shared passwords are in use, and who holds them?", "What do you do when someone who knew a shared password leaves?", "Walk me through the last time a password had to be changed because it was exposed."],
                             "rationale":  "Shared passwords are common in OT and rarely changed, so one disclosure can expose many systems at once. A defined response to a compromised password limits the damage."
                         },
                         {
                             "id":  "USER1.13",
                             "elementId":  "SPE6",
                             "theme":  "USER",
                             "code":  "USER 1.13",
                             "title":  "User login display information",
                             "evidencePrompt":  "Record whether and how login information is shown to users to help them detect misuse. Base the ML on how useful and consistent that information is.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "At login, users see information such as when they last logged in, so they can tell if someone else has used their account.",
                             "promptQuestions":  ["What does a user see about previous logins when they sign in?", "Which of your systems show nothing of the kind?", "What would an operator do if the last login shown was not theirs?"],
                             "rationale":  "The account holder is often the first person able to recognise misuse, provided the system shows enough to notice it. Showing recent login details gives the asset owner a cheap means of detection."
                         },
                         {
                             "id":  "USER1.14",
                             "elementId":  "SPE6",
                             "theme":  "USER",
                             "code":  "USER 1.14",
                             "title":  "User login failure displays",
                             "evidencePrompt":  "Record what is shown when a login fails and whether it avoids giving away useful detail. Base the ML on how consistently that feedback is kept minimal.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "A failed login gives away as little as possible. In particular, the message does not say whether the username or the password was wrong.",
                             "promptQuestions":  ["What message appears on your HMIs and servers when a login fails?", "How have you checked the login messages on device web pages and remote access?", "Can you show me a failed login on one system?"],
                             "rationale":  "Detailed failure messages let attackers find valid accounts and refine their guesses. Keeping failure messages uninformative slows that reconnaissance."
                         },
                         {
                             "id":  "USER1.15",
                             "elementId":  "SPE6",
                             "theme":  "USER",
                             "code":  "USER 1.15",
                             "title":  "Consecutive login failures",
                             "evidencePrompt":  "Record the lockout threshold and behaviour, and how they are weighed against operational access needs. Base the ML on whether the control is in place and sensibly set.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "After a set number of failed logins in a row, the account locks for a set time or until an administrator releases it. The limit is chosen with operational risk in mind.",
                             "promptQuestions":  ["How many failed attempts lock an account, and for how long?", "How did you set the limit for operator accounts, where a lockout could stop someone acting?", "What happens if an operator locks themselves out on a night shift?"],
                             "rationale":  "Unlimited login attempts allow brute-force guessing, while aggressive lockout can deny an operator access when it is needed, so the threshold has to be set with the operational context in mind."
                         },
                         {
                             "id":  "USER1.16",
                             "elementId":  "SPE6",
                             "theme":  "USER",
                             "code":  "USER 1.16",
                             "title":  "Session integrity",
                             "evidencePrompt":  "Record how sessions are protected against hijacking and modification. Base the ML on the strength and coverage of those protections.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Once a user session is open, it is protected from being hijacked or changed without authorisation.",
                             "promptQuestions":  ["How are remote and web sessions to the control system protected after login?", "Which protocols in use carry sessions without any protection?", "How would you know if a session had been taken over?"],
                             "rationale":  "An authenticated session is a trusted channel. If it can be hijacked or altered, the authentication that opened it counts for little, so the session has to stay protected until it ends."
                         },
                         {
                             "id":  "USER1.17",
                             "elementId":  "SPE6",
                             "theme":  "USER",
                             "code":  "USER 1.17",
                             "title":  "Concurrent sessions",
                             "evidencePrompt":  "Record the limits on concurrent sessions for each interface and how they are enforced. Base the ML on whether limits are set and work.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "On each interface, there is a limit on how many sessions any one user, service or device can hold at the same time.",
                             "promptQuestions":  ["How many sessions can one account have open at once on your systems?", "Where have no limits been set?", "How would you spot the same account logged in from two places?"],
                             "rationale":  "Without a limit, a stolen identity can be used in many places at once, which also makes detection harder."
                         },
                         {
                             "id":  "USER1.18",
                             "elementId":  "SPE6",
                             "theme":  "USER",
                             "code":  "USER 1.18",
                             "title":  "Screen lock",
                             "evidencePrompt":  "Record the screen lock policy, the need to re-authenticate, and where locking is disabled on purpose because of operational risk. Base the ML on how well those decisions are reasoned and applied.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Screens lock on request or after a set idle time and the user must log in again to carry on. The exception is where locking would put the IACS at greater risk, such as an operator who needs instant control.",
                             "promptQuestions":  ["What idle time is set before screens lock?", "Which screens are deliberately set never to lock, and who decided that?", "How are operator stations without a screen lock protected in other ways?"],
                             "rationale":  "An unattended, unlocked HMI is easy to misuse, but a screen that locks at the wrong moment can block an urgent operator action. The requirement therefore allows an exception where locking would increase the risk to the process."
                         },
                         {
                             "id":  "USER1.19",
                             "elementId":  "SPE6",
                             "theme":  "USER",
                             "code":  "USER 1.19",
                             "title":  "Component authentication",
                             "evidencePrompt":  "Record how connected components are identified and authenticated. Base the ML on how consistently component authentication is applied across the IACS.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Every component connected to the IACS is identified and authenticated before it is trusted on the network.",
                             "promptQuestions":  ["What stops someone plugging an unknown device into a control network?", "How do your systems confirm a device is the one it claims to be?", "Walk me through what happened the last time a new device was added."],
                             "rationale":  "Without component authentication, rogue or spoofed devices can join the network and be trusted, which gives direct access to control networks."
                         },
                         {
                             "id":  "USER2.1",
                             "elementId":  "SPE6",
                             "theme":  "USER",
                             "code":  "USER 2.1",
                             "title":  "Authorization",
                             "evidencePrompt":  "Record how the systems enforce the assigned access rights, with evidence from the running systems. Base the ML on how consistently authorisation is enforced.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The systems themselves enforce the access rights assigned to each user, so nobody can do more on them than their rights allow.",
                             "promptQuestions":  ["How do your control systems stop a user doing more than their role allows?", "Which systems let any logged-in user do everything?", "Can you show me an operator account attempting an engineering task?"],
                             "rationale":  "Rights that are assigned and not enforced exist only on paper, and OT systems often let an authenticated user do far more than their role allows. Least privilege and role assignment take effect on the running system only when the rights are enforced."
                         },
                         {
                             "id":  "USER2.2",
                             "elementId":  "SPE6",
                             "theme":  "USER",
                             "code":  "USER 2.2",
                             "title":  "Separation of duties",
                             "evidencePrompt":  "Record where separation of duties is applied and how concentration of privilege is avoided. Base the ML on how deliberately duties are separated for sensitive functions.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Duties are split so that no IACS user holds more privilege than needed and no one person can carry out a sensitive function alone.",
                             "promptQuestions":  ["Which sensitive tasks need more than one person, such as changing logic and approving it?", "Who holds both administrator and engineering rights, and why?", "How do you split duties when the site has only a few engineers?"],
                             "rationale":  "Concentrated privilege makes insider abuse and the compromise of a single account far more dangerous. Separating duties limits what any one identity can do alone, whether its owner is honest or the account has been taken over."
                         },
                         {
                             "id":  "USER2.3",
                             "elementId":  "SPE6",
                             "theme":  "USER",
                             "code":  "USER 2.3",
                             "title":  "Multiple approvals",
                             "evidencePrompt":  "Record which high-impact actions need more than one approval and how the safety exception is defined. Base the ML on how well the control and its exception are set. Mark not applicable if there are no such actions.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Actions that could seriously affect the industrial process need approval from at least two people, unless holding back would cause more harm.",
                             "promptQuestions":  ["Which actions on the process need a second person to approve them?", "How have you defined the cases where waiting for approval would be more dangerous?", "Walk me through a recent action that needed two approvals."],
                             "rationale":  "For actions that could damage the process or hurt people, a second approver guards against both error and coercion. The safety exception means an approval step must never stop a necessary protective action."
                         },
                         {
                             "id":  "USER2.4",
                             "elementId":  "SPE6",
                             "theme":  "USER",
                             "code":  "USER 2.4",
                             "title":  "Manual elevation of privileges",
                             "evidencePrompt":  "Record how privilege elevation and overrides are made explicit and logged. Base the ML on whether elevation is deliberate and traceable.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Anything that needs higher rights, supervisor overrides included, requires the user to raise their privilege on purpose. No account gains elevated rights silently or holds them all the time.",
                             "promptQuestions":  ["How does an engineer get administrator rights when a task needs them?", "Which accounts hold elevated rights permanently?", "How are supervisor overrides recorded, and who reviews them?"],
                             "rationale":  "Standing elevated privilege is a large risk that is easy to overlook, and overrides that leave no trace cannot be controlled or reviewed. Explicit elevation keeps high-privilege actions visible and accountable."
                         },
                         {
                             "id":  "EVENT1.1",
                             "elementId":  "SPE7",
                             "theme":  "EVENT",
                             "code":  "EVENT 1.1",
                             "title":  "Event detection",
                             "evidencePrompt":  "Record how security events are detected, logged, analysed and responded to from start to finish. Base the ML on how well the steps connect and how often they are used.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Security events detected on the IACS are reported, logged, analysed and acted on, at once or later, so those managing security have what they need. The other requirements in this element add the detail.",
                             "promptQuestions":  ["Walk me through what happens after a security event is detected on the control system.", "Who looks at the events and decides what to do?", "Tell me about the last event that led to action."],
                             "rationale":  "An organisation cannot respond to events it never detects, and OT has historically had little visibility of security events. When detection, logging and response work together, a compromise that would have gone unseen becomes an incident that can be managed."
                         },
                         {
                             "id":  "EVENT1.2",
                             "elementId":  "SPE7",
                             "theme":  "EVENT",
                             "code":  "EVENT 1.2",
                             "title":  "Event reporting",
                             "evidencePrompt":  "Record how, how quickly and to whom security events are reported. Base the ML on the timeliness and reliability of reporting.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Security events on the IACS reach the people and systems that need them fast enough for them to act.",
                             "promptQuestions":  ["Who is told when a security event is detected, and how?", "How long does an alert on the control network take to reach someone?", "What happens to alerts raised outside working hours?"],
                             "rationale":  "A detected event that is never reported might as well have gone undetected, and in OT a delay can let an incident spread."
                         },
                         {
                             "id":  "EVENT1.3",
                             "elementId":  "SPE7",
                             "theme":  "EVENT",
                             "code":  "EVENT 1.3",
                             "title":  "Event reporting interfaces",
                             "evidencePrompt":  "Record the interfaces used to report security events and how well they connect to monitoring and SOC tools. Base the ML on how standard and usable those interfaces are.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Security events are sent out through interfaces that are widely accepted in industry and security practice.",
                             "promptQuestions":  ["How do events from your control systems get to your monitoring tools or SOC?", "Which systems use custom or vendor-only formats for their events?", "Which systems cannot send their events anywhere?"],
                             "rationale":  "Common interfaces let OT events feed into wider monitoring and IT security operations without fragile custom integration, so detection can extend beyond a single system."
                         },
                         {
                             "id":  "EVENT1.4",
                             "elementId":  "SPE7",
                             "theme":  "EVENT",
                             "code":  "EVENT 1.4",
                             "title":  "Logging",
                             "evidencePrompt":  "Record what is logged, how logs are protected and how long they are kept. Base the ML on coverage, protection and whether retention is long enough.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Security events on the IACS are recorded in one or more event or audit logs, which are protected from tampering and kept for long enough.",
                             "promptQuestions":  ["Which systems keep security logs, and where are they stored?", "Who can change or delete the logs?", "How long are logs kept, and how was that period chosen?"],
                             "rationale":  "Logs are the raw material for detection and investigation. Logs that are unprotected or kept only briefly may be altered or gone by the time an incident has to be reconstructed."
                         },
                         {
                             "id":  "EVENT1.5",
                             "elementId":  "SPE7",
                             "theme":  "EVENT",
                             "code":  "EVENT 1.5",
                             "title":  "Log entries",
                             "evidencePrompt":  "Record what log entries contain and whether that supports attribution and correlation in time. Base the ML on how complete and analysable the entries are.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Each log entry carries enough detail to show who or what did what and when, so actions can be attributed and events lined up in time across systems.",
                             "promptQuestions":  ["What does a typical log entry on your systems record?", "How do you keep clocks in step so events from different systems line up?", "Show me a log entry and tell me who made the change."],
                             "rationale":  "Log entries with too little detail cannot be tied to the people or systems involved or placed in sequence across systems, which makes investigation very difficult."
                         },
                         {
                             "id":  "EVENT1.6",
                             "elementId":  "SPE7",
                             "theme":  "EVENT",
                             "code":  "EVENT 1.6",
                             "title":  "Log access",
                             "evidencePrompt":  "Record how logs are accessed for analysis and whether the interfaces are standard and practical. Base the ML on how usable log access is in practice.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Security audit and event logs can be reached for analysis through widely accepted interfaces.",
                             "promptQuestions":  ["How does someone get at the logs on a controller or HMI during an investigation?", "Which logs can only be read on the device itself?", "Show me how you would pull last week\u0027s logs from one system."],
                             "rationale":  "Logs that cannot be reached and read by standard means tend to go unused, and then they add nothing to detection or response."
                         },
                         {
                             "id":  "EVENT1.7",
                             "elementId":  "SPE7",
                             "theme":  "EVENT",
                             "code":  "EVENT 1.7",
                             "title":  "Event analysis",
                             "evidencePrompt":  "Record how events are analysed, by whom and how quickly, with examples of incidents that were characterised. Base the ML on whether timely analysis takes place in practice.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Security events are analysed promptly to work out whether an attack, compromise or incident is under way and what kind it is.",
                             "promptQuestions":  ["Who reviews security events, and how soon after they occur?", "How do you decide whether an event is an incident?", "Tell me about a recent event you investigated and what you concluded."],
                             "rationale":  "Collected events are of no use until someone interprets them, and timely analysis can catch an intrusion while it is under way. Without it, the intrusion is found only after the damage is done."
                         },
                         {
                             "id":  "EVENT1.8",
                             "elementId":  "SPE7",
                             "theme":  "EVENT",
                             "code":  "EVENT 1.8",
                             "title":  "Incident handling and response",
                             "evidencePrompt":  "Record the incident response process, how current it is and evidence that it is exercised, including OT-specific considerations. Base the ML on how developed and practised the capability is.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "There is a current, maintained process for assessing and responding to IACS security incidents, written for OT conditions.",
                             "promptQuestions":  ["How does your incident response plan deal with systems you cannot shut down?", "Who from operations takes part when an incident is declared?", "When did you last exercise the plan, and what changed afterwards?"],
                             "rationale":  "OT incident response differs from IT because safety and availability come first and taking a system offline may not be possible. A rehearsed process designed for OT keeps the response from making the incident worse."
                         },
                         {
                             "id":  "EVENT1.9",
                             "elementId":  "SPE7",
                             "theme":  "EVENT",
                             "code":  "EVENT 1.9",
                             "title":  "Vulnerability handling",
                             "evidencePrompt":  "Record how vulnerabilities are received, assessed, tracked and resolved or accepted. Base the ML on whether vulnerability handling is systematic and timely.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Known and newly found IACS vulnerabilities are identified and dealt with promptly. Each one is tracked until it is fixed or its risk is accepted.",
                             "promptQuestions":  ["How do you hear about new vulnerabilities in the products on your site?", "Who decides whether a vulnerability is fixed or its risk accepted?", "Show me a vulnerability you are tracking and where it stands."],
                             "rationale":  "New vulnerabilities appear all the time, and in OT they often cannot be patched quickly. A process that tracks each one to a decision stops them piling up unmanaged, and it links directly to risk management and patching."
                         },
                         {
                             "id":  "AVAIL1.1",
                             "elementId":  "SPE8",
                             "theme":  "AVAIL",
                             "code":  "AVAIL 1.1",
                             "title":  "Continuity management",
                             "evidencePrompt":  "Record the disaster recovery plan, business continuity plan or both, whether they cover cyber scenarios, and how current and tested they are. Base the ML on how complete, maintained and exercised the plans are.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "A current disaster recovery plan, business continuity plan or both are in place. They cover disasters, handling failures and keeping the required level of operation going, with a cyber incident as one of the scenarios.",
                             "promptQuestions":  ["Which cyber scenarios does your continuity plan cover?", "How would you keep the plant running if the control network were unavailable?", "When was the plan last tested, and what did it show?"],
                             "rationale":  "A cyber attack can stop a plant as surely as a fire or flood, and continuity plans written before that was widely recognised often leave it out. A current plan returns the process to a safe, running state after serious disruption."
                         },
                         {
                             "id":  "AVAIL1.2",
                             "elementId":  "SPE8",
                             "theme":  "AVAIL",
                             "code":  "AVAIL 1.2",
                             "title":  "Resource availability management",
                             "evidencePrompt":  "Record how risks from power failure, capacity limits, hardware failure and denial of service are managed, along with the remediation and spares arrangements. Base the ML on how thoroughly these threats to availability are anticipated and covered.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The IACS is protected against failures from power problems, capacity or processing overload, hardware faults and deliberate denial of service. Fixes such as replacing a device are planned in advance.",
                             "promptQuestions":  ["What happens to the control system if mains power fails?", "How do you know when a network or server is close to its capacity?", "Which spares do you hold, and how long would a failed controller take to replace?"],
                             "rationale":  "Availability is the top priority in OT, and it can be lost to a power failure or an overloaded link as easily as to an attack. Managing these failures, with spares and replacement plans in place, keeps the process running."
                         },
                         {
                             "id":  "AVAIL1.3",
                             "elementId":  "SPE8",
                             "theme":  "AVAIL",
                             "code":  "AVAIL 1.3",
                             "title":  "Failure-state",
                             "evidencePrompt":  "Record the predetermined failure states and how the system is brought to them when a compromise is detected. Base the ML on how well those states are defined, implemented and understood.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "If the IACS cannot keep running normally after a security compromise is detected, it moves to a state decided in advance.",
                             "promptQuestions":  ["What state should the process go to if normal control had to stop after a cyber attack?", "How do operators know when to move the plant to that state?", "When was moving to that state last tested?"],
                             "rationale":  "An unplanned collapse after a compromise can be dangerous, while a predetermined safe state protects people and equipment. Defining that state in advance means the safety and availability decision is taken when there is time to think."
                         },
                         {
                             "id":  "AVAIL2.1",
                             "elementId":  "SPE8",
                             "theme":  "AVAIL",
                             "code":  "AVAIL 2.1",
                             "title":  "Backup",
                             "evidencePrompt":  "Record what is backed up, how often and to what recovery point. Base the ML on the coverage and regularity of backups.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The IACS is backed up at regular intervals so it can be brought back to a stable state.",
                             "promptQuestions":  ["What do you back up across the control system, including controller logic and configuration?", "How often does each backup run?", "Which systems are not backed up, and why?"],
                             "rationale":  "Backups are the last resort when prevention fails. Without them, OT recovery can mean rebuilding controllers and logic from scratch under pressure. With regular backups, recovery becomes a restore."
                         },
                         {
                             "id":  "AVAIL2.2",
                             "elementId":  "SPE8",
                             "theme":  "AVAIL",
                             "code":  "AVAIL 2.2",
                             "title":  "Backup non-interference",
                             "evidencePrompt":  "Record how the backup process is checked for any effect on normal operation, including timing and resource use. Base the ML on how deliberately that is confirmed.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Taking backups does not disturb the normal running of the IACS.",
                             "promptQuestions":  ["When do backups run, and how did you choose that time?", "How did you check that a backup does not slow the network or the servers?", "Tell me about any time a backup affected the process."],
                             "rationale":  "A backup job that uses too many resources or touches live systems at the wrong time can cause the outage it is meant to help recover from."
                         },
                         {
                             "id":  "AVAIL2.3",
                             "elementId":  "SPE8",
                             "theme":  "AVAIL",
                             "code":  "AVAIL 2.3",
                             "title":  "Backup verification",
                             "evidencePrompt":  "Record how backup integrity is checked when each backup completes and periodically afterwards. Base the ML on whether the check is routine and would catch a bad backup before it is needed.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Backup data is checked for integrity when each backup finishes and again from time to time afterwards, to confirm it can still be used.",
                             "promptQuestions":  ["How do you know a backup completed without errors?", "How often do you check that older backups are still readable?", "When did a check last find a bad backup?"],
                             "rationale":  "Corrupted or incomplete backups are often discovered only at the moment of recovery, when it is too late."
                         },
                         {
                             "id":  "AVAIL2.4",
                             "elementId":  "SPE8",
                             "theme":  "AVAIL",
                             "code":  "AVAIL 2.4",
                             "title":  "Backup media",
                             "evidencePrompt":  "Record how backup media is stored, protected and kept available, including offsite storage and confidentiality. Base the ML on how well the media is protected.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "Backup media is handled and stored securely, so it stays intact, genuine and available, and its contents stay confidential.",
                             "promptQuestions":  ["Where are your backups kept, and who can get to them?", "How are backups protected when they leave site?", "How would you know if a backup had been altered?"],
                             "rationale":  "A backup is a full copy of the system, so badly stored media is a recovery risk and an attractive target for theft. Careful handling protects recovery and stops the backup becoming a source of leaks."
                         },
                         {
                             "id":  "AVAIL2.5",
                             "elementId":  "SPE8",
                             "theme":  "AVAIL",
                             "code":  "AVAIL 2.5",
                             "title":  "Backup restoration",
                             "evidencePrompt":  "Record how restoration is performed and tested, and typical recovery times compared with operational needs. Base the ML on whether restoration is proven, timely and rehearsed.",
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true,
                             "hint":  "The IACS can be restored from backup to a stable state in good time, and restores are practised.",
                             "promptQuestions":  ["How long would it take to restore a failed controller or server from backup?", "When did you last do a test restore, and what did you learn?", "Who can carry out a restore if your usual engineer is away?"],
                             "rationale":  "A backup that cannot be restored promptly is little better than none, and in OT the recovery time often decides how much an incident costs. Proven, timely restoration limits how long a serious incident keeps the plant down."
                         }
                     ],
    "_requirementsNote":  "Requirement codes/titles extracted and verified from the body of 62443-2-1:2024. Questions are paraphrased assessor prompts (NOT verbatim IEC text); \u0027verbatimText\u0027 slots are empty for the licence holder to populate. OT lens is an empty first-draft slot per requirement for the consultant. ML anchors are paraphrased.",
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
                          "_note":  "Optional. Off by default. When enabled, each requirement gains an optional target ML (from risk / 62443-3-2). Report then adds achieved-vs-target gap and the roadmap targets shortfalls. When off, the report shows the achieved-ML profile only.",
                          "targetScale":  [
                                              "ML1",
                                              "ML2",
                                              "ML3",
                                              "ML4"
                                          ]
                      },
    "_captureNote":  "One selection per requirement from achievedScale (not-met / ML1-4 / unknown / na). Each requirement shows its title and the maturity selector; no filler question. SPE summaries orient the consultant. Populate \u0027verbatimText\u0027 per requirement from the licensed standard for the full requirement wording. Target ML overlay is optional (per-SPE when enabled).",
    "_hintNote":  "Per-requirement \u0027hint\u0027 is a paraphrased, closely-aligned memory jog in plain language (NOT IEC verbatim). Intended for a collapsible panel. \u0027verbatimText\u0027 remains the slot for authoritative requirement wording from the licensed standard.",
    "_rationaleNote":  "Per-requirement \u0027rationale\u0027 is a plain-language \u0027why this matters\u0027 (2-3 sentences, practitioner voice, OT consequence where relevant). Original explanatory text, not reproduced IEC wording. Companion to \u0027hint\u0027 (what it is) and to the empty \u0027verbatimText\u0027/\u0027otLens\u0027 slots.",
    "targetDimensionLabelPlural":  "Sites"
};
