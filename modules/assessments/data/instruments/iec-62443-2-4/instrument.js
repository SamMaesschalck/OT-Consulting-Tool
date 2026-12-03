/* Copyright (c) 2026 SolutionsPT. All rights reserved. Proprietary and confidential; licensed use only, see LICENCE.txt. */
// AUTO-GENERATED from data/instruments/iec-62443-2-4/instrument.json - do not edit; edit the .json then re-run scripts/build-data.ps1
window.App = window.App || {};
window.App.Data = window.App.Data || {};
window.App.Data.instruments = window.App.Data.instruments || {};
window.App.Data.instruments["iec-62443-2-4"] = window.App.Data.instruments["iec-62443-2-4"] || {};
window.App.Data.instruments["iec-62443-2-4"].instrument = {
    "id":  "iec-62443-2-4",
    "title":  "ISA/IEC 62443-2-4:2023 Service Provider Security Program Assessment",
    "display":  {
                    "standardRef":  "ISA/IEC 62443-2-4:2023",
                    "elementNoun":  "functional area",
                    "elementNounTitle":  "Functional area",
                    "elementNounPlural":  "functional areas",
                    "requirementNoun":  "requirement",
                    "programmeNoun":  "service provider security programme",
                    "programmeTitle":  "Service provider security programme",
                    "elementShort":  "functional area",
                    "elementShortPlural":  "functional areas",
                    "elementSheet":  "By area",
                    "targetSource":  "the contract with the asset owner"
                },
    "framework":  "ISA/IEC 62443-2-4",
    "edition":  "2.0 (2023)",
    "family":  "iec-62443",
    "contentVersion":  "1.0.0",
    "scoringFamily":  "program-maturity-ml",
    "scoringProfileRef":  "program-maturity-ml",
    "targetDimension":  "service-provider",
    "targetDimensionLabel":  "Service provider",
    "targetDimensionLabelPlural":  "Service providers",
    "status":  "active",
    "elementScoping":  true,
    "framing":  "ISA/IEC 62443-2-4:2023 sets out the security processes a service provider can offer an asset owner when it integrates or maintains the asset owner\u0027s automation solution. Together those processes make up the provider\u0027s security programme. The requirements fall into twelve functional areas. Each requirement is either a base requirement or an enhancement of one, and each is rated on its own at one of four maturity levels, ML1 to ML4. The maturity model is the same as in 62443-2-1:2024 and 62443-4-1. The asset owner usually decides in the contract which requirements apply to the service, and a functional area the contract does not cover is left out of the assessment.",
    "sourceNote":  "Functional area structure, requirement identifiers and the maturity model are taken from ISA/IEC 62443-2-4:2023 (Edition 2.0), held under licence. Titles, hints, rationales, evidence prompts and ML anchors are written in our own words, and no text from the standard is reproduced. The assessment gives a gap and maturity profile and does not certify conformity. Source: ISA/IEC 62443-2-4:2023 (copyright IEC).",
    "maturityNote":  "Reuses the program-maturity-ml scoring family. 62443-2-4 uses the same four maturity levels as 62443-2-1:2024, with one difference of meaning at ML3: a process counts as practised once the provider has delivered it to an asset owner at least once.",
    "maturityModel":  {
                          "basis":  "CMMI-SVC; MLs apply independently per base requirement and per enhancement; documentation required from ML2 upward",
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
                                             "readAs":  "documented, with staff shown to be capable",
                                             "glossary":  "The process is documented, and the staff who perform it are shown to be trained or capable. ML2 is the first level that requires documentation."
                                         },
                                         {
                                             "id":  "ML3",
                                             "name":  "Defined / Practiced",
                                             "anchor":  "The provider has used the ML2 process to deliver the service to an asset owner at least once, and can show that delivery repeats across its organisation, adapted to each contract.",
                                             "shortAnchor":  "Documented process delivered for an asset owner at least once, repeatable across the organisation.",
                                             "readAs":  "delivered for an asset owner at least once, and repeatable across the organisation",
                                             "glossary":  "The process has been used to deliver the service to an asset owner at least once and is shown to repeat across the organisation."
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
                          "_display":  "Show these full definitions ONCE in a help/reference panel, not inline on every requirement. The per-requirement selector uses achievedScale.ordered[].short labels only. \u0027readAs\u0027 and \u0027glossary\u0027 are the report\u0027s wording for each level."
                      },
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
    "elements":  [
                     {
                         "id":  "SP01",
                         "name":  "Solution staffing",
                         "summary":  "The provider vets and briefs the people it puts on the asset owner\u0027s automation solution, subcontractors included, binds them to the owner\u0027s rules and names a lead for security."
                     },
                     {
                         "id":  "SP02",
                         "name":  "Assurance",
                         "summary":  "The provider gives the asset owner evidence that the solution is secure enough, covering its components, the safe use of scanning tools and a hardening guide that its staff follow."
                     },
                     {
                         "id":  "SP03",
                         "name":  "Architecture",
                         "summary":  "The provider designs, hardens and protects the solution. The area covers risk assessment, network segmentation, device administration and the protection of sensitive data."
                     },
                     {
                         "id":  "SP04",
                         "name":  "Wireless",
                         "summary":  "The provider documents, secures and controls any wireless networks that form part of the solution."
                     },
                     {
                         "id":  "SP05",
                         "name":  "SIS",
                         "summary":  "The provider protects the safety instrumented system from other systems and from unauthorised change, including control of its configuration mode."
                     },
                     {
                         "id":  "SP06",
                         "name":  "Configuration management",
                         "summary":  "The provider keeps drawings, as-built records, the asset register and device settings accurate, and checks them."
                     },
                     {
                         "id":  "SP07",
                         "name":  "Remote access",
                         "summary":  "The provider declares its remote access to the solution, has each session approved, protects the connection and uses only accepted tools."
                     },
                     {
                         "id":  "SP08",
                         "name":  "Event management",
                         "summary":  "The provider sets up detection, logging and reporting of security events, incidents and process alarms on the solution."
                     },
                     {
                         "id":  "SP09",
                         "name":  "Account management",
                         "summary":  "The provider administers accounts and passwords on the solution, covering unique and default accounts, account removal and password rules."
                     },
                     {
                         "id":  "SP10",
                         "name":  "Malware protection",
                         "summary":  "The provider installs and maintains anti-malware protection, shows that it works and keeps the equipment and portable media it supplies free of malware."
                     },
                     {
                         "id":  "SP11",
                         "name":  "Patch management",
                         "summary":  "The provider qualifies, reports on, sources and installs patches, and the asset owner approves each one."
                     },
                     {
                         "id":  "SP12",
                         "name":  "Backup/Restore",
                         "summary":  "The provider backs up and restores the solution, documents and verifies the process, and supports disaster recovery."
                     }
                 ],
    "requirements":  [
                         {
                             "id":  "SP.01.01-BR",
                             "code":  "SP.01.01 BR",
                             "elementId":  "SP01",
                             "kind":  "BR",
                             "theme":  "ORG",
                             "title":  "Staff briefed on 62443-2-4 duties",
                             "hint":  "When the owner asks for it, the provider puts on the job only its own staff who have been briefed on the 62443-2-4 requirements this owner has chosen and who work to them.",
                             "promptQuestions":  ["How do your engineers find out which 62443-2-4 requirements a particular owner has asked for?", "What stops someone who has missed the briefing from being sent to site?", "Walk me through how the last person you added to a project was briefed."],
                             "rationale":  "Many incidents start with an engineer who did not know a rule existed, for example one who plugs in a personal USB stick. Staff who have been briefed are less likely to weaken the system by accident.",
                             "evidencePrompt":  "Ask for the briefing or training material, attendance or acknowledgement records for staff on this job, and how new joiners are briefed before they start.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.01.01-RE1",
                             "code":  "SP.01.01 RE(1)",
                             "elementId":  "SP01",
                             "kind":  "RE",
                             "parentId":  "SP.01.01-BR",
                             "theme":  "ORG",
                             "title":  "Subcontractors briefed on 62443-2-4 duties",
                             "hint":  "Extends SP.01.01 to people brought in from outside: subcontractors and consultants assigned to the job must also be briefed on the owner\u0027s chosen 62443-2-4 requirements and work to them.",
                             "promptQuestions":  ["How do subcontractors and consultants learn which 62443-2-4 requirements apply on this owner\u0027s job?", "What happens if a subcontractor turns up on site without that briefing?", "Show me the briefing record for a subcontractor on a recent project."],
                             "rationale":  "Third parties often know the least about a site. Briefing them to the same standard as the provider\u0027s own staff means the owner does not get a lower standard of work from subcontracted people.",
                             "rationaleOwnerOperator":  "Third parties often know the least about a site. Briefing them to the same standard as the in-house team means the organisation does not get a lower standard of work from subcontracted people.",
                             "evidencePrompt":  "Ask for the briefing pack issued to subcontractors and consultants, signed acknowledgements, and the contract clauses that pass these duties down.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.01.02-BR",
                             "code":  "SP.01.02 BR",
                             "elementId":  "SP01",
                             "kind":  "BR",
                             "theme":  "ORG",
                             "title":  "Staff briefed on owner\u0027s site security rules",
                             "hint":  "The provider can arrange that everyone it assigns, subcontractors and consultants included, knows the owner\u0027s own security policies and procedures and follows them. These are the site\u0027s rules, over and above 62443-2-4.",
                             "promptQuestions":  ["How do you get hold of each owner\u0027s site security rules before your people start?", "How do you check that subcontractors keep to those rules once they are on site?", "Tell me about a time someone broke a site rule. How did you deal with it?"],
                             "rationale":  "Each site has its own rules, for example on shared maintenance accounts. People who have not been told them can break them without meaning to, and the owner carries the consequences.",
                             "rationaleOwnerOperator":  "Each site has its own rules, for example on shared maintenance accounts. People who have not been told them can break them without meaning to, and the organisation carries the consequences.",
                             "evidencePrompt":  "Ask how the owner\u0027s site rules reach each person before they start, for example induction records, read-and-sign sheets or site-specific briefing notes.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.01.02-RE1",
                             "code":  "SP.01.02 RE(1)",
                             "elementId":  "SP01",
                             "kind":  "RE",
                             "parentId":  "SP.01.02-BR",
                             "theme":  "ORG",
                             "title":  "Staff follow owner\u0027s MoC and permit to work",
                             "hint":  "Adds change control to SP.01.02: everyone the provider assigns, subcontractors and consultants included, knows and follows the owner\u0027s management of change and permit to work processes for automation equipment and its connections.",
                             "promptQuestions":  ["When your engineer needs to change a controller or a network link, how do they start the owner\u0027s change process?", "What do you do when an urgent fix cannot wait for a permit?", "Walk me through the MoC or permit raised for your most recent change on site."],
                             "rationale":  "Changes to controllers, workstations and servers made outside the owner\u0027s change process are hard to trace and can open unauthorised routes into the system.",
                             "rationaleOwnerOperator":  "Changes to controllers, workstations and servers made outside the organisation\u0027s change process are hard to trace and can open unauthorised routes into the system.",
                             "evidencePrompt":  "Ask for completed MoC and permit to work records raised by provider staff on recent jobs, and how staff are briefed on the owner\u0027s change process.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.01.03-BR",
                             "code":  "SP.01.03 BR",
                             "elementId":  "SP01",
                             "kind":  "BR",
                             "theme":  "ORG",
                             "title":  "Staff bound to protect owner data",
                             "hint":  "Its own staff on the job have been told about, and keep to, the policies, procedures and contract terms (an NDA, for instance) that protect the confidentiality of the owner\u0027s data. The provider can make this a condition of assigning them.",
                             "promptQuestions":  ["How do your staff know which of the owner\u0027s information is confidential?", "What contract terms bind your people to keep owner data private?", "How would you find out if someone had shared owner drawings outside the project?"],
                             "rationale":  "Owner data such as control logic, drawings and network details can leak through simple carelessness, like a printout left on a desk. Staff need to know what is confidential and how to handle it.",
                             "rationaleOwnerOperator":  "Confidential data such as control logic, drawings and network details can leak through simple carelessness, like a printout left on a desk. Staff need to know what is confidential and how to handle it.",
                             "evidencePrompt":  "Ask for the NDA or confidentiality terms in place, how staff are told about them, and any signed acknowledgements for people on this job.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.01.03-RE1",
                             "code":  "SP.01.03 RE(1)",
                             "elementId":  "SP01",
                             "kind":  "RE",
                             "parentId":  "SP.01.03-BR",
                             "theme":  "ORG",
                             "title":  "Subcontractors bound to protect owner data",
                             "hint":  "Extends SP.01.03 to third parties: subcontractors, consultants and representatives assigned to the job must also know and follow the rules protecting the owner\u0027s data.",
                             "promptQuestions":  ["How do you pass the owner\u0027s confidentiality rules down to subcontractors and consultants?", "What do you do if a subcontractor will not accept the terms you need?", "Show me the confidentiality terms for a subcontractor on a current job."],
                             "rationale":  "Confidential owner data often passes to third parties during a project. Without matching obligations on them, the owner\u0027s protection stops at the provider\u0027s own staff.",
                             "rationaleOwnerOperator":  "Confidential data often passes to third parties during a project. Without matching obligations on them, its protection stops at the organisation\u0027s own staff.",
                             "evidencePrompt":  "Ask for the NDAs or flow-down clauses with subcontractors and consultants, and how those people are told what data is confidential.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.01.04-BR",
                             "code":  "SP.01.04 BR",
                             "elementId":  "SP01",
                             "kind":  "BR",
                             "theme":  "ORG",
                             "title":  "Only background-checked staff assigned",
                             "hint":  "When the owner asks, the provider assigns only its own staff who have passed security background checks. Checks apply where they are feasible and only as far as local law allows.",
                             "promptQuestions":  ["What background checks do your staff go through before working on an owner\u0027s control system?", "How do you handle staff in countries where those checks are not allowed?", "How often are checks repeated for people who stay on long projects?"],
                             "rationale":  "A background check cannot prove that someone is trustworthy, but it can show a known history of concern before that person is given access to control systems.",
                             "evidencePrompt":  "Ask for the vetting policy, what checks it covers (for example identity and criminal record), how often they are repeated, and the check records for staff on this job. Note any country where checks are not possible.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.01.04-RE1",
                             "code":  "SP.01.04 RE(1)",
                             "elementId":  "SP01",
                             "kind":  "RE",
                             "parentId":  "SP.01.04-BR",
                             "theme":  "ORG",
                             "title":  "Only background-checked subcontractors assigned",
                             "hint":  "Same test as SP.01.04, applied to subcontractors, consultants and representatives: those the provider assigns must also have passed security background checks, again where feasible and lawful.",
                             "promptQuestions":  ["How do you confirm that a subcontractor\u0027s staff have been vetted?", "How much do you rely on the subcontractor\u0027s own word about vetting?", "What happens when a subcontractor cannot vouch for one of its people?"],
                             "rationale":  "Third-party staff often get the same access as the provider\u0027s own people, so the owner needs the same assurance about them before they reach the system.",
                             "rationaleOwnerOperator":  "Third-party staff often get the same access as the in-house team, so the organisation needs the same assurance about them before they reach the system.",
                             "evidencePrompt":  "Ask how the provider confirms vetting for subcontractor staff, for example contract clauses, supplier attestations or check results, and how gaps are handled.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.01.05-BR",
                             "code":  "SP.01.05 BR",
                             "elementId":  "SP01",
                             "kind":  "BR",
                             "theme":  "ORG",
                             "title":  "Named security contact for the solution",
                             "hint":  "The provider can name one security contact for the job who answers for four things: liaising with the owner on conformance, explaining the provider\u0027s security view to owner staff, checking tenders meet the agreed requirements, and reporting deviations.",
                             "promptQuestions":  ["Who acts as your security contact for this owner\u0027s system?", "How does that person check a tender against the owner\u0027s requirements before it goes out?", "What does your contact do when your internal rules and the owner\u0027s requirements disagree?"],
                             "rationale":  "A single named contact gives the owner one place to raise security questions and to agree how deviations, including gaps against 62443-3-3, will be handled or compensated.",
                             "rationaleOwnerOperator":  "A single named contact gives the organisation one place to raise security questions and to decide how deviations, including gaps against 62443-3-3, will be handled or compensated.",
                             "evidencePrompt":  "Ask who the named contact is, their written role description, and examples of deviations or tender issues they have raised with the owner.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.01.06-BR",
                             "code":  "SP.01.06 BR",
                             "elementId":  "SP01",
                             "kind":  "BR",
                             "theme":  "ORG",
                             "title":  "Qualified security lead assigned",
                             "hint":  "There are written minimum OT security qualifications for the provider\u0027s security lead role, and when the owner asks, the lead assigned to the job meets them.",
                             "promptQuestions":  ["What qualifications and experience do you require of a security lead?", "How do you check that the lead on this job meets them?", "What do you do if nobody available meets the criteria for a project?"],
                             "rationale":  "Weak security decisions, or poor delivery of sound ones, leave the system exposed. A lead with proven OT security experience makes both less likely.",
                             "evidencePrompt":  "Ask for the qualification criteria for the role (experience, training, certifications), the assigned lead\u0027s CV or records against them, and whether the owner agreed the criteria.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.01.07-BR",
                             "code":  "SP.01.07 BR",
                             "elementId":  "SP01",
                             "kind":  "BR",
                             "theme":  "ORG",
                             "title":  "Owner told about staff changes",
                             "hint":  "Whenever staff, subcontractors or consultants with access to the automation solution join, leave or change role, the provider can tell the owner, so access can be granted or withdrawn.",
                             "promptQuestions":  ["How quickly does the owner hear when someone with access leaves your project?", "Who on your side is responsible for sending that notice?", "Show me the last leaver notice you sent to an owner."],
                             "rationale":  "The owner can only revoke badges, accounts and access lists for people it knows have gone. Late notice leaves live access with people who no longer need it.",
                             "rationaleOwnerOperator":  "Badges, accounts and access lists can only be revoked for people known to have gone. Late notice leaves live access with people who no longer need it.",
                             "evidencePrompt":  "Ask for the agreed notification timescale and scope, and records of recent leaver or role-change notices sent to the owner.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.02.01-BR",
                             "code":  "SP.02.01 BR",
                             "elementId":  "SP02",
                             "kind":  "BR",
                             "theme":  "ORG",
                             "title":  "Evidence that components are secure enough",
                             "hint":  "A document for the owner: for each component the provider is responsible for, evidence that its security is adequate for the risk it carries, such as certificates or test reports.",
                             "promptQuestions":  ["What security evidence do you hand the owner for the components you supply?", "How do you decide whether a component\u0027s evidence is enough for its level of risk?", "Show me the evidence pack from your most recent handover."],
                             "rationale":  "The owner needs grounds to trust each component beyond the vendor\u0027s word. Test results, certifications or assessments show whether the protection fits the risk.",
                             "rationaleOwnerOperator":  "The organisation needs grounds to trust each component beyond the vendor\u0027s word. Test results, certifications or assessments show whether the protection fits the risk.",
                             "evidencePrompt":  "This is a deliverable. Ask for the component security verification records for each component in scope, such as certificates (for example 62443-4-2), penetration, fuzz or robustness test reports, or assessment results.",
                             "deliverableDoc":  true,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.02.02-BR",
                             "code":  "SP.02.02 BR",
                             "elementId":  "SP02",
                             "kind":  "BR",
                             "theme":  "EVENT",
                             "title":  "Recommended security tools and safe use",
                             "hint":  "The provider can recommend security analysis tools, such as network scanners, and give the owner written guidance on what each is for, how to use it, the harm it can do to the system and how to avoid that harm.",
                             "promptQuestions":  ["Which security analysis tools do you recommend for this kind of system?", "What have you seen go wrong when a scanner was run on a live control network?", "How do you tell the owner which settings or timing keep a scan safe?"],
                             "rationale":  "Scanning can find rogue devices and open ports, but a careless scan can upset a live control network. The owner needs to know the risks and how to limit them before anyone runs a tool.",
                             "rationaleOwnerOperator":  "Scanning can find rogue devices and open ports, but a careless scan can upset a live control network. The organisation needs to know the risks and how to limit them before anyone runs a tool.",
                             "evidencePrompt":  "This is a deliverable. Ask for the tool guide, which should list the recommended security analysis tools, their purpose, how to use them, their known effects on performance and the settings or timing that avoid those effects.",
                             "deliverableDoc":  true,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.02.02-RE1",
                             "code":  "SP.02.02 RE(1)",
                             "elementId":  "SP02",
                             "kind":  "RE",
                             "parentId":  "SP.02.02-BR",
                             "theme":  "EVENT",
                             "title":  "Owner approval before running scans",
                             "hint":  "Adds a step to SP.02.02: before anyone from the provider runs a network scan or other security analysis tool at the owner\u0027s site, the owner has to approve it.",
                             "promptQuestions":  ["Who at the owner signs off before your team runs a scan on site?", "What would happen if an engineer started a scan without that approval?", "Walk me through the approval for the last scan you ran."],
                             "rationale":  "Even a well-configured scan can affect a running system. Approval lets the owner pick the timing and accept the risk before the scan runs.",
                             "rationaleOwnerOperator":  "Even a well-configured scan can affect a running system. Approval lets the organisation pick the timing and accept the risk before the scan runs.",
                             "evidencePrompt":  "Ask for the approval procedure and recent approval records, such as permits or signed requests, for scans run on the owner\u0027s site.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.02.02-RE2",
                             "code":  "SP.02.02 RE(2)",
                             "elementId":  "SP02",
                             "kind":  "RE",
                             "parentId":  "SP.02.02-BR",
                             "theme":  "EVENT",
                             "title":  "Scheduled scans for unknown devices and weaknesses",
                             "hint":  "Goes further than SP.02.02: the provider plans and runs the tools itself to find undocumented or unauthorised systems and vulnerabilities, working within the owner\u0027s standard operating procedures.",
                             "promptQuestions":  ["When do you schedule discovery scans during a project or support contract?", "How do you fit a scan around the owner\u0027s operating procedures?", "Tell me about an unknown device or vulnerability a scan found, and what happened next."],
                             "rationale":  "Unknown devices and unexpected open ports are common ways in. Regular scans, for example just before handover or on an agreed maintenance cycle, find them without disrupting production.",
                             "rationaleOwnerOperator":  "Unknown devices and unexpected open ports are common ways in. Regular scans, for example just before a system goes into service or on a planned maintenance cycle, find them without disrupting operations.",
                             "evidencePrompt":  "Ask for the scan schedule, recent scan reports covering wired and wireless segments, and how findings were followed up.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.02.02-RE3",
                             "code":  "SP.02.02 RE(3)",
                             "elementId":  "SP02",
                             "kind":  "RE",
                             "parentId":  "SP.02.02-BR",
                             "theme":  "AVAIL",
                             "title":  "System proven to tolerate network scans",
                             "hint":  "Written proof for the owner that the control system components keep their essential functions running while system or network scans take place during normal operation. Builds on SP.02.02.",
                             "promptQuestions":  ["How have you tested that the controllers keep running while being scanned?", "Which components in this system have not been through that kind of test?", "Show me a scan tolerance test report for a system like this one."],
                             "rationale":  "If a scan can stall a controller, the owner cannot safely check its own network. Proof of tolerance lets the owner scan as a routine task without putting production at risk.",
                             "rationaleOwnerOperator":  "If a scan can stall a controller, the organisation cannot safely check its own network. Proof of tolerance makes scanning a routine task that does not put operations at risk.",
                             "evidencePrompt":  "This is a deliverable. Ask for test evidence that essential control functions kept running during system or network scans, for example robustness or scan tolerance test reports that reference 62443-3-3.",
                             "deliverableDoc":  true,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.02.03-BR",
                             "code":  "SP.02.03 BR",
                             "elementId":  "SP02",
                             "kind":  "BR",
                             "theme":  "COMP",
                             "title":  "Hardening guide for the solution",
                             "hint":  "A hardening guide for the owner: written instructions on how to harden this automation solution, for example its architecture, its security settings and how to add new components safely.",
                             "promptQuestions":  ["What hardening guide do you give the owner at handover?", "How do you keep the guide in step with supplier updates and new components?", "Show me the hardening guide from a recent project."],
                             "rationale":  "The owner needs to know which settings and design choices protect the system, so that it can operate the system and connect it to other networks without undoing them.",
                             "rationaleOwnerOperator":  "The people who operate the system need to know which settings and design choices protect it, so that they can run it and connect it to other networks without undoing them.",
                             "evidencePrompt":  "This is a deliverable. Ask for the hardening guide for the automation solution. It should cover, for example, firewall placement and rules, security settings, verification steps and the installation of new components, and refer to any supplier guides.",
                             "deliverableDoc":  true,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.02.03-RE1",
                             "code":  "SP.02.03 RE(1)",
                             "elementId":  "SP02",
                             "kind":  "RE",
                             "parentId":  "SP.02.03-BR",
                             "theme":  "COMP",
                             "title":  "Hardening guide followed during work",
                             "hint":  "Builds on SP.02.03: the provider makes sure its own hardening guidelines and procedures are followed whenever its people work on the automation solution, during the build and in later maintenance.",
                             "promptQuestions":  ["How do you check that hardening has been applied before a system leaves your hands?", "What happens when an engineer has to depart from the hardening guide?", "Walk me through the hardening checks from your last site acceptance test."],
                             "rationale":  "Checks during build and maintenance catch hardening settings that were missed or undone before they turn into weak points.",
                             "evidencePrompt":  "Ask for completed hardening checklists, FAT and SAT records or maintenance reports showing hardening was checked, and how deviations were handled.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.03.01-BR",
                             "code":  "SP.03.01 BR",
                             "elementId":  "SP03",
                             "kind":  "BR",
                             "theme":  "ORG",
                             "title":  "Perform or support a security risk assessment",
                             "hint":  "The provider has the skills and method to run a security risk assessment of the automation solution, or to take part in one led by the owner or its agent. This is a capability, so a written report is not required here.",
                             "promptQuestions":  ["How do you go about a security risk assessment for an automation system?", "When the owner leads the assessment, what does your team contribute?", "Walk me through a risk assessment you ran or took part in recently."],
                             "rationale":  "Risk assessment is the basis for security design choices and later remediation. The asset owner needs a provider that can either run one or bring detailed knowledge of the system to one.",
                             "rationaleOwnerOperator":  "Risk assessment is the basis for security design choices and later remediation. The engineering team needs to be able to either run one or bring detailed knowledge of the system to one.",
                             "evidencePrompt":  "Ask for the risk assessment method, a recent example (redacted if needed) and the names of the people qualified to run or contribute to one.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.03.01-RE1",
                             "code":  "SP.03.01 RE(1)",
                             "elementId":  "SP03",
                             "kind":  "RE",
                             "parentId":  "SP.03.01-BR",
                             "theme":  "ORG",
                             "title":  "Report risk findings and mitigations",
                             "hint":  "Adds reporting to SP.03.01: the provider tells the owner what its risk assessments of the automation solution found, with the mitigations and procedures it recommends.",
                             "promptQuestions":  ["How do you present risk findings to an owner?", "How do you decide which mitigation to recommend for each issue?", "Show me a findings summary you gave an owner, redacted if you need to."],
                             "rationale":  "Reporting each issue with a proposed fix lets the asset owner decide what to treat and plan the budget for it.",
                             "rationaleOwnerOperator":  "Reporting each issue with a proposed fix lets the organisation decide what to treat and plan the budget for it.",
                             "evidencePrompt":  "Ask for a sample risk assessment report or findings summary given to an asset owner, showing the issues found and the mitigations proposed.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.03.01-RE2",
                             "code":  "SP.03.01 RE(2)",
                             "elementId":  "SP03",
                             "kind":  "RE",
                             "parentId":  "SP.03.01-BR",
                             "theme":  "ORG",
                             "title":  "Independent security review of the control system",
                             "hint":  "Beyond SP.03.01, the provider can confirm that the control system used has had an architecture review, security assessment or threat analysis by an independent party the owner accepts.",
                             "promptQuestions":  ["Which independent reviews has this control system been through?", "How does the owner get a say in who the reviewer is?", "Which version of the system did the latest independent review cover?"],
                             "rationale":  "An outside review gives the asset owner more confidence than the supplier\u0027s own claims. It is usually done on the control system product and arranged by its supplier or by the provider.",
                             "rationaleOwnerOperator":  "An outside review gives the organisation more confidence than the supplier\u0027s own claims. It is usually done on the control system product and arranged by its supplier or by the engineering team.",
                             "evidencePrompt":  "Ask for the independent review or assessment report (or certificate), who carried it out, its scope and date, and how the asset owner agreed the reviewer was acceptable.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.03.02-BR",
                             "code":  "SP.03.02 BR",
                             "elementId":  "SP03",
                             "kind":  "BR",
                             "theme":  "NET",
                             "title":  "Build the network to the approved design",
                             "hint":  "What gets installed matches the approved design: the provider can build the communication architecture, firewalls or equivalent security devices included, as the owner specified and approved it.",
                             "promptQuestions":  ["How do you check that the installed network matches the approved design?", "What happens when site conditions force a change from that design?", "Show me how the as-built drawings for a recent job were updated."],
                             "rationale":  "Segmentation only protects the system if what is installed matches what was designed and agreed. Design records also need updating as the build changes so they stay accurate.",
                             "evidencePrompt":  "Ask for the approved network design, the as-built drawings, and records (such as FAT/SAT checks or firewall rule reviews) showing the installed segmentation matches the design.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.03.02-RE1",
                             "code":  "SP.03.02 RE(1)",
                             "elementId":  "SP03",
                             "kind":  "RE",
                             "parentId":  "SP.03.02-BR",
                             "theme":  "NET",
                             "title":  "Map segments and mark interfaces trusted or not",
                             "hint":  "Adds detail to SP.03.02: the provider identifies and records each communication segment and its interfaces to other segments, external networks included, and marks each interface trusted or untrusted.",
                             "promptQuestions":  ["How do you find every point where the control network connects to something else?", "Who decides whether an interface counts as trusted, and on what basis?", "Walk me through the segment drawing for a system you delivered."],
                             "rationale":  "The asset owner cannot protect boundaries nobody has found. A segment map with a trust label on each interface shows where controls are needed, such as BPCS to SIS or links out to historians.",
                             "rationaleOwnerOperator":  "The organisation cannot protect boundaries nobody has found. A segment map with a trust label on each interface shows where controls are needed, such as BPCS to SIS or links out to historians.",
                             "evidencePrompt":  "Ask for the segment inventory or zone and conduit drawing showing every interface, the segments it joins, any external access points and whether it is designated trusted or untrusted.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.03.02-RE2",
                             "code":  "SP.03.02 RE(2)",
                             "elementId":  "SP03",
                             "kind":  "RE",
                             "parentId":  "SP.03.02-BR",
                             "theme":  "NET",
                             "title":  "Protect untrusted interfaces",
                             "hint":  "Following on from the trust labels in RE(1), every interface marked untrusted gets a network security device or equivalent, and the provider writes down how each one is protected, including the policies and rules applied.",
                             "promptQuestions":  ["What protects the untrusted interfaces on the systems you build?", "How do you record the firewall rules and the reason for each one?", "Who maintains those rule sets after handover?"],
                             "rationale":  "Untrusted interfaces are the obvious ways in, including the link between the control network and the site network. Written rule sets let the asset owner maintain them after handover.",
                             "rationaleOwnerOperator":  "Untrusted interfaces are the obvious ways in, including the link between the control network and the site network. Written rule sets let them be maintained correctly once the system is in service.",
                             "evidencePrompt":  "Ask for the firewall or security device rule sets for each untrusted interface, the written policy behind them, and the handover record if the asset owner now maintains them.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.03.03-BR",
                             "code":  "SP.03.03 BR",
                             "elementId":  "SP03",
                             "kind":  "BR",
                             "theme":  "EVENT",
                             "title":  "Manage vulnerabilities in the solution",
                             "hint":  "Vulnerability management for the automation solution and its policies and procedures: the provider can find, assess, fix and disclose weaknesses. This covers new ones in the parts it is responsible for and ones already made public.",
                             "promptQuestions":  ["How do you find out about new vulnerabilities in the products you have installed?", "How long does it take you to tell an owner about one that affects their system?", "Walk me through a recent vulnerability, from first notice to what you recommended."],
                             "rationale":  "New weaknesses appear throughout the life of a system. The asset owner relies on the provider to spot those in the parts it is responsible for and to propose fixes or remediation plans.",
                             "rationaleOwnerOperator":  "New weaknesses appear throughout the life of a system. The engineering team needs to spot those in the parts it is responsible for and to propose fixes or remediation plans.",
                             "evidencePrompt":  "Ask for the vulnerability handling procedure, the sources monitored (supplier advisories, feeds), and a recent example showing assessment, recommended action and notice to the asset owner.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.03.03-RE1",
                             "code":  "SP.03.03 RE(1)",
                             "elementId":  "SP03",
                             "kind":  "RE",
                             "parentId":  "SP.03.03-BR",
                             "theme":  "NET",
                             "title":  "Document known protocol weaknesses and mitigations",
                             "hint":  "A document for the owner describing how to mitigate weaknesses in the communication protocols used, where those weaknesses were known before integration or maintenance began. Adds to SP.03.03.",
                             "promptQuestions":  ["Which protocols in this system have known weaknesses, such as no authentication?", "How do you tell the owner about those weaknesses before the system goes live?", "Show me the protocol weakness document from a recent project."],
                             "rationale":  "Many industrial protocols were designed without encryption or authentication. Knowing this at the start lets the asset owner add compensating measures, such as locking down ports or physically protecting links.",
                             "rationaleOwnerOperator":  "Many industrial protocols were designed without encryption or authentication. Knowing this at the start lets the organisation add compensating measures, such as locking down ports or physically protecting links.",
                             "evidencePrompt":  "This is a deliverable. Ask for the document on protocol weaknesses and mitigations for the automation solution, or a sample from another project, and check that it covers each protocol in use.",
                             "deliverableDoc":  true,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.03.04-BR",
                             "code":  "SP.03.04 BR",
                             "elementId":  "SP03",
                             "kind":  "BR",
                             "theme":  "NET",
                             "title":  "Secure, accurate time synchronisation",
                             "hint":  "The provider can set up time synchronisation for the automation solution so it comes from a secure, accurate source over a protocol accepted by both IT security and industrial automation practitioners.",
                             "promptQuestions":  ["Where do the devices in this system get their time from?", "How is that time source protected against tampering?", "What happens to your logs if the time source fails or drifts?"],
                             "rationale":  "Event logs only help an investigation if their timestamps can be trusted and lined up across devices. A tampered or drifting clock undermines forensic work.",
                             "evidencePrompt":  "Ask how the time source is connected and protected, which protocol is used (for example IEC 61588 PTP or authenticated NTP), and the time settings on a sample of devices.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.03.05-BR",
                             "code":  "SP.03.05 BR",
                             "elementId":  "SP03",
                             "kind":  "BR",
                             "theme":  "COMP",
                             "title":  "Enable only needed functions",
                             "hint":  "Only features the solution needs, or the owner approves, are switched on. On request the provider disables unneeded software, services, USB and wireless, allows only authorised addresses, guards diagnostic and unused switch ports, and keeps this through maintenance.",
                             "promptQuestions":  ["How do you decide which services and ports to switch off on a new workstation or server?", "What stops a maintenance visit from re-enabling something you had disabled?", "Show me the hardening checklist from a recent build."],
                             "rationale":  "Every unused service, port or interface is another way in. Cutting them back, and checking that maintenance does not re-enable them, shrinks what an attacker can reach.",
                             "evidencePrompt":  "Ask for hardening checklists, port and service listings, network scan results showing only authorised addresses, switch port settings, and how hardening is rechecked after maintenance.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.03.05-RE1",
                             "code":  "SP.03.05 RE(1)",
                             "elementId":  "SP03",
                             "kind":  "RE",
                             "parentId":  "SP.03.05-BR",
                             "theme":  "COMP",
                             "title":  "Only authorised CA certificates installed",
                             "hint":  "Extends SP.03.05 to certificates: the provider can verify that the only CA certificates installed, self-signed ones included, are needed, authorised and documented, and remove any the owner has not approved.",
                             "promptQuestions":  ["How do you deal with the default CA certificates an operating system installs?", "Who decides which certificates the system is allowed to trust?", "What do you check after an upgrade puts certificates back?"],
                             "rationale":  "Operating systems install a broad set of default CA certificates. Leaving them in place lets software the asset owner never wanted be trusted on control system hosts.",
                             "rationaleOwnerOperator":  "Operating systems install a broad set of default CA certificates. Leaving them in place lets software the organisation never wanted be trusted on control system hosts.",
                             "evidencePrompt":  "Ask for the approved certificate list, a certificate store export from a sample host compared against it, and the procedure for removing default CA certificates after installs and upgrades.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.03.06-BR",
                             "code":  "SP.03.06 BR",
                             "elementId":  "SP03",
                             "kind":  "BR",
                             "theme":  "USER",
                             "title":  "Workstation session lock",
                             "hint":  "On the workstations it is responsible for, the provider can turn on session locking as the owner requires, so the screen is hidden and input blocked until the user or an administrator unlocks it.",
                             "promptQuestions":  ["How are lock timeouts set on the workstations you supply?", "How do you handle operator stations that must stay visible in a control room?", "Can you lock a sample workstation now and show me how it unlocks?"],
                             "rationale":  "Unattended workstations, particularly those used to manage network devices or wireless, can be read or used by anyone passing. A lock stops casual misuse and exposure of what is on screen.",
                             "evidencePrompt":  "Ask for the lock settings (timeout, unlock method) applied by policy or build standard, the list of workstations covered, and a demonstration on a sample machine.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.03.07-BR",
                             "code":  "SP.03.07 BR",
                             "elementId":  "SP03",
                             "kind":  "BR",
                             "theme":  "NET",
                             "title":  "Engineering devices cannot bypass controls",
                             "hint":  "Engineering and maintenance workstations, wired or wireless and handhelds included, are installed and set up so they cannot bypass the access controls on the devices they work on or the security devices at the boundary with Level 3.",
                             "promptQuestions":  ["How do your engineers\u0027 laptops and handhelds connect to controllers and instruments?", "Where could an engineering device reach field devices without going through the access controls?", "Show me on the network drawing where engineering devices connect."],
                             "rationale":  "A laptop or handheld connected straight to field devices can sidestep every check on the normal path. Removing such direct routes keeps engineering work inside the system\u0027s access controls.",
                             "evidencePrompt":  "Ask how engineering and handheld devices connect to control and instrumentation devices, for network drawings showing no direct paths around access controls, and for their configuration records.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.03.07-RE1",
                             "code":  "SP.03.07 RE(1)",
                             "elementId":  "SP03",
                             "kind":  "RE",
                             "parentId":  "SP.03.07-BR",
                             "theme":  "USER",
                             "title":  "Multi-factor login on workstations",
                             "hint":  "Adds MFA to SP.03.07: where the owner requires it, the provider can set up multi-factor authentication on the automation solution workstations it is responsible for, and no others.",
                             "promptQuestions":  ["Which workstations on this system need more than a password to log in?", "How are the tokens or cards for the second factor issued and withdrawn?", "Can you show me a multi-factor login on one of the workstations?"],
                             "rationale":  "A password alone is weak on machines in open or unattended areas. A second factor, such as a smart card, makes stolen or guessed credentials far less useful to an intruder.",
                             "evidencePrompt":  "Ask for the multi-factor design, the workstations it covers, the factors used, and a demonstration of a login on a sample workstation.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.03.08-BR",
                             "code":  "SP.03.08 BR",
                             "elementId":  "SP03",
                             "kind":  "BR",
                             "theme":  "USER",
                             "title":  "Least privilege for network device administration",
                             "hint":  "For the network devices it is responsible for, the provider can set up administration on least privilege, so each administrator gets only the rights their task needs.",
                             "promptQuestions":  ["Who has admin access to the switches and firewalls you look after?", "How do you decide what rights each administrator account gets?", "Show me the accounts and privilege levels on one of those switches."],
                             "rationale":  "Switches, routers and firewalls are frequent targets and hold the segmentation together. Limiting admin rights reduces the damage a misused or compromised account can do.",
                             "evidencePrompt":  "Ask for the network device admin account list, the privilege levels assigned, and the device configuration showing restricted rights for each account or role.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.03.08-RE1",
                             "code":  "SP.03.08 RE(1)",
                             "elementId":  "SP03",
                             "kind":  "RE",
                             "parentId":  "SP.03.08-BR",
                             "theme":  "USER",
                             "title":  "Access control on network devices",
                             "hint":  "Takes SP.03.08 further: the provider can configure access controls on network devices, wireless ones included, to whatever scheme the owner requires, for example where roles other than administrator are allowed in.",
                             "promptQuestions":  ["What access scheme has the owner asked for on its network devices?", "How do you set up roles other than administrator on a switch or access point?", "Walk me through the roles configured on a device you installed."],
                             "rationale":  "Where the asset owner splits network administration across several roles, the devices have to enforce that split. Otherwise everyone with access ends up with full rights.",
                             "rationaleOwnerOperator":  "Where the organisation splits network administration across several roles, the devices have to enforce that split. Otherwise everyone with access ends up with full rights.",
                             "evidencePrompt":  "Ask for the access control scheme agreed with the asset owner, the roles configured on sample switches, routers and access points, and their access lists.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.03.08-RE2",
                             "code":  "SP.03.08 RE(2)",
                             "elementId":  "SP03",
                             "kind":  "RE",
                             "parentId":  "SP.03.08-BR",
                             "theme":  "DATA",
                             "title":  "Protect network device admin data",
                             "hint":  "The provider can protect the data used to administer communication devices, such as passwords and configuration, against disclosure or tampering, both stored and in transit. It covers data marked as needing protection under SP.03.10.",
                             "promptQuestions":  ["How are admin passwords stored on the network devices you configure?", "What protocols do your engineers use to manage those devices remotely?", "Where are device configuration backups kept, and who can read them?"],
                             "rationale":  "Stolen or altered device credentials and configuration hand an attacker control of the network. Encryption on the device and on management links keeps that data out of reach.",
                             "evidencePrompt":  "Ask how admin credentials and configuration are protected (encrypted storage, SSH or TLS for management) and for the summary given to the asset owner when requested.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.03.08-RE3",
                             "code":  "SP.03.08 RE(3)",
                             "elementId":  "SP03",
                             "kind":  "RE",
                             "parentId":  "SP.03.08-BR",
                             "theme":  "USER",
                             "title":  "Mutual authentication for device administration",
                             "hint":  "When the owner requires it, administration of communication devices uses mutual authentication: the administrator and the device each prove who they are before a session starts. Builds on SP.03.08.",
                             "promptQuestions":  ["How does a device know that the person logging in is authorised?", "How does your engineer know they are connected to the genuine device?", "Can you show me how an admin session is set up on one of these devices?"],
                             "rationale":  "Mutual authentication stops an attacker posing as either side. The device can reject people who are not authorised and the administrator knows the device is genuine.",
                             "evidencePrompt":  "Ask which method is used (certificates, challenge and response, Kerberos), the device settings that enable it, and a demonstration of an admin session.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.03.09-BR",
                             "code":  "SP.03.09 BR",
                             "elementId":  "SP03",
                             "kind":  "BR",
                             "theme":  "DATA",
                             "title":  "Only valid, authorised control actions and flows",
                             "hint":  "Control actions and data flows, configuration changes included, must be valid, started or approved by an authorised user, and sent over an approved path in the approved direction. The provider can configure the solution to enforce this when asked.",
                             "promptQuestions":  ["How does the system reject a setpoint write that is out of range?", "Which connections are allowed to send commands to the controllers, and who decided that?", "Walk me through how a configuration change reaches a controller on a system you delivered."],
                             "rationale":  "Controllers should not act on commands that are out of range, from the wrong person or arriving by an unexpected route. Checking all three guards against both mistakes and malicious writes.",
                             "evidencePrompt":  "Ask for the configured limits on setpoint writes, the list of connections and ports allowed to send commands, the permission model, and any dual approval used for high-impact actions.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.03.10-BR",
                             "code":  "SP.03.10 BR",
                             "elementId":  "SP03",
                             "kind":  "BR",
                             "theme":  "DATA",
                             "title":  "Identify data that needs protecting",
                             "hint":  "A record for the owner of where data needing protection is stored and how it flows, with the confidentiality, integrity and availability it needs. The owner defines or approves what counts as needing protection.",
                             "promptQuestions":  ["How do you work out which data in the system needs protecting?", "Who agrees the criteria for sensitive data with the owner?", "Show me the data register from a recent project."],
                             "rationale":  "Passwords, certificates, control logic, logs and backups can only be protected once someone knows where they are. The asset owner sets or approves the criteria, so the provider works from those.",
                             "rationaleOwnerOperator":  "Passwords, certificates, control logic, logs and backups can only be protected once someone knows where they are. The organisation sets the criteria and the engineering team works from them.",
                             "evidencePrompt":  "This is a deliverable. Ask for the register of places where sensitive data is stored and the data flows, with their protection requirements, and check that the asset owner set or approved the criteria used.",
                             "deliverableDoc":  true,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.03.10-RE1",
                             "code":  "SP.03.10 RE(1)",
                             "elementId":  "SP03",
                             "kind":  "RE",
                             "parentId":  "SP.03.10-BR",
                             "theme":  "DATA",
                             "title":  "Access control on sensitive data",
                             "hint":  "Follows on from SP.03.10: the provider configures the solution\u0027s access controls so the data identified there cannot be disclosed or changed without authority, at rest or in transit.",
                             "promptQuestions":  ["How is each item in the data register protected once the system is built?", "Which sensitive data still travels across the network unprotected?", "Show me the permissions on one place where control logic or passwords are stored."],
                             "rationale":  "Once sensitive data has been identified, the system has to be set up to guard it. Typical measures include encryption and protection against memory dumps and sniffing.",
                             "evidencePrompt":  "Ask how each item in the sensitive data register is protected, with configuration evidence for permissions, encryption and certificates on a sample of storage points and flows.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.03.10-RE2",
                             "code":  "SP.03.10 RE(2)",
                             "elementId":  "SP03",
                             "kind":  "RE",
                             "parentId":  "SP.03.10-BR",
                             "theme":  "DATA",
                             "title":  "Document data retention capabilities",
                             "hint":  "The owner receives a written description of what the solution can do to store and archive sensitive data: capacities, pruning and purging, retention timeouts and similar. Adds to SP.03.10.",
                             "promptQuestions":  ["How long does this system keep event and history data before it is overwritten?", "When would the owner need an external archive?", "Show me where you documented retention for a system you delivered."],
                             "rationale":  "Historical data and events are needed for forensics and event analysis. The asset owner must know how long they are kept and whether an external archive is needed.",
                             "rationaleOwnerOperator":  "Historical data and events are needed for forensics and event analysis. The organisation must know how long they are kept and whether an external archive is needed.",
                             "evidencePrompt":  "This is a deliverable. Ask for the data retention description for the automation solution, and check that it states capacities, retention periods, how data is purged and any export to a history archive.",
                             "deliverableDoc":  true,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.03.10-RE3",
                             "code":  "SP.03.10 RE(3)",
                             "elementId":  "SP03",
                             "kind":  "RE",
                             "parentId":  "SP.03.10-BR",
                             "theme":  "DATA",
                             "title":  "Use accepted cryptography and manage keys",
                             "hint":  "The provider can configure the solution to use cryptography, algorithms and key handling included, that both security and industrial automation practitioners accept, and tell the owner the resulting settings on request.",
                             "promptQuestions":  ["Which algorithms and key lengths does this system use?", "How are keys created and replaced over the life of the system?", "What would you tell an owner who asked for the cryptographic settings today?"],
                             "rationale":  "Weak or home-grown cryptography gives a false sense of protection. Current, recognised algorithms with properly handled keys keep encrypted data and links trustworthy.",
                             "evidencePrompt":  "Ask for the cryptographic settings of supplied components (algorithms, how keys are generated, stored and distributed) and the summary given to the asset owner.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.03.10-RE4",
                             "code":  "SP.03.10 RE(4)",
                             "elementId":  "SP03",
                             "kind":  "RE",
                             "parentId":  "SP.03.10-BR",
                             "theme":  "DATA",
                             "title":  "Wipe data from removed components",
                             "hint":  "When it takes a component out of the solution, the provider can permanently delete or destroy all the protected data held on it, as identified under SP.03.10.",
                             "promptQuestions":  ["What happens to a controller or disk when you remove it from a site?", "How do you wipe devices that cannot be erased with normal tools?", "Show me the disposal record for a component you removed recently."],
                             "rationale":  "A retired controller, disk or workstation may still hold passwords, configuration or control logic. Wiping or destroying its memory stops anyone who later gets hold of it reading that data.",
                             "rationaleOwnerOperator":  "A retired controller, disk or workstation may still hold passwords, configuration or control logic. Wiping or destroying its memory stops anyone who later gets hold of it reading that data.",
                             "evidencePrompt":  "Ask for the sanitisation procedure, the method used for each type of media, and wipe or disposal records for recently removed components.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.04.01-BR",
                             "code":  "SP.04.01 BR",
                             "elementId":  "SP04",
                             "kind":  "BR",
                             "theme":  "NET",
                             "title":  "Wireless architecture records kept current",
                             "hint":  "Wireless architecture records stay current: the provider keeps its documents up to date on data exchange with wireless instruments and over secure links, defences against intruders, limits on handheld users and, where required, protection of remote wireless management.",
                             "promptQuestions":  ["How do you keep wireless drawings current after a change on site?", "What stops a worker with a handheld from reaching parts of the system they should not?", "Show me the wireless architecture record for a recent job, with its revision history."],
                             "rationale":  "Wireless reaches beyond the site fence. If the record of what is transmitting and how it is protected is out of date, a way into the automation solution can easily be missed.",
                             "evidencePrompt":  "Ask for current wireless architecture drawings or descriptions with revision history, showing data flows, wireless bridges and the security controls on each link, and ask what triggers an update after a change.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.04.02-BR",
                             "code":  "SP.04.02 BR",
                             "elementId":  "SP04",
                             "kind":  "BR",
                             "theme":  "NET",
                             "title":  "Wireless authentication and access control",
                             "hint":  "Wireless access is protected by authentication and access control methods that both security and industrial automation practitioners accept. The provider can configure the solution to use them for the owner.",
                             "promptQuestions":  ["How does a wireless device prove it is allowed to join the network?", "How do you limit what a connected wireless device can reach?", "Why did you choose that authentication method for this site?"],
                             "rationale":  "Weak or home-grown wireless authentication lets anyone within radio range join the network. Recognised methods give the asset owner a known level of protection.",
                             "rationaleOwnerOperator":  "Weak or home-grown wireless authentication lets anyone within radio range join the network. Recognised methods give the organisation a known level of protection.",
                             "evidencePrompt":  "Ask for the wireless configuration showing the authentication method (for example WPA3-Enterprise or 802.1X) and the access control lists, and the provider\u0027s procedure or standard build that sets them.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.04.02-RE1",
                             "code":  "SP.04.02 RE(1)",
                             "elementId":  "SP04",
                             "kind":  "RE",
                             "parentId":  "SP.04.02-BR",
                             "theme":  "NET",
                             "title":  "Wireless traffic protected in transit",
                             "hint":  "Beyond controlling who joins (SP.04.02), the wireless traffic itself is protected, and any cryptography used for this is of a kind accepted by both security and industrial automation practitioners.",
                             "promptQuestions":  ["How is traffic protected between wireless instruments, access points and bridges?", "Which ciphers or protocols do you refuse to use, and why?", "Show me the encryption settings on a wireless link you configured."],
                             "rationale":  "Radio traffic can be captured from outside the site. Protecting it stops eavesdropping on, and tampering with, process data and commands sent over the air.",
                             "evidencePrompt":  "Ask for the wireless and backhaul configuration showing the encryption and integrity settings in use, and the provider\u0027s guidance on which ciphers and protocols it accepts.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.04.03-BR",
                             "code":  "SP.04.03 BR",
                             "elementId":  "SP04",
                             "kind":  "BR",
                             "theme":  "NET",
                             "title":  "Wireless protocol conformance statement",
                             "hint":  "A document for the owner stating whether each wireless protocol in the solution complies with standards commonly used in industrial security and with the radio regulations that apply.",
                             "promptQuestions":  ["Which wireless protocols does this system use?", "How do you confirm a wireless product is legal to operate in the owner\u0027s country?", "Show me a conformance statement you have given an owner."],
                             "rationale":  "The asset owner needs to know the wireless technology has been vetted for industrial use and is legal to operate at the site before it carries control data.",
                             "rationaleOwnerOperator":  "The organisation needs to know the wireless technology has been vetted for industrial use and is legal to operate at the site before it carries control data.",
                             "evidencePrompt":  "This is a deliverable. Ask for the wireless protocol conformance statement, which should list each protocol in use, the industry standard it follows (for example ISA100.11a, WirelessHART or IEEE 802.11) and its compliance with local radio regulations.",
                             "deliverableDoc":  true,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.04.03-RE1",
                             "code":  "SP.04.03 RE(1)",
                             "elementId":  "SP04",
                             "kind":  "RE",
                             "parentId":  "SP.04.03-BR",
                             "theme":  "NET",
                             "title":  "Wireless network names reveal nothing",
                             "hint":  "Adds naming rules to SP.04.03: each wireless network gets a unique identifier that means something to site staff but tells an outside listener nothing about the network, its location or its owner.",
                             "promptQuestions":  ["How do you choose names for wireless networks on a site?", "What would an outsider learn from the network names on your last project?", "How do you advise an owner whose naming scheme gives away too much?"],
                             "rationale":  "An SSID carrying a company or unit name tells an attacker what they are looking at and where. Where the asset owner sets the names, the provider advises on or reviews them.",
                             "rationaleOwnerOperator":  "An SSID carrying a company or unit name tells an attacker what they are looking at and where. Where the names are set elsewhere in the organisation, the engineering team advises on or reviews them.",
                             "evidencePrompt":  "Ask for the list of wireless network identifiers (SSIDs and similar) with the naming convention, and any guidance or review the provider gave on names the asset owner chose.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.04.03-RE2",
                             "code":  "SP.04.03 RE(2)",
                             "elementId":  "SP04",
                             "kind":  "RE",
                             "parentId":  "SP.04.03-BR",
                             "theme":  "NET",
                             "title":  "Wireless addresses assigned and verified",
                             "hint":  "Builds on SP.04.03: the provider can set the addresses of the solution\u0027s wireless devices and then verify that each one was assigned correctly.",
                             "promptQuestions":  ["How are addresses given to wireless devices on the systems you build?", "How do you check that a device has the address you planned for it?", "What would tell you that an unknown device had taken an address on the wireless network?"],
                             "rationale":  "Rogue or spoofed addresses, or a dynamic address service that changes them, can let an unknown device in or knock a known one off the network.",
                             "evidencePrompt":  "Ask for the address allocation plan for wireless devices, the configuration that fixes or reserves each address, and the record of the check that assigned addresses match the plan.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.05.01-BR",
                             "code":  "SP.05.01 BR",
                             "elementId":  "SP05",
                             "kind":  "BR",
                             "theme":  "ORG",
                             "title":  "SIS communications risk reviewed",
                             "hint":  "When the owner asks, the provider can confirm that the SIS communications in the solution have had a security architecture review or risk assessment, and that the findings were acted on.",
                             "promptQuestions":  ["On a site with a SIS, how do you find out whether its communications have had a security review?", "What do you do when a review finding has no recorded fix, or the fix falls to you?", "Walk me through a recent job where you checked that SIS review findings had been closed."],
                             "rationale":  "The SIS is the last layer of protection for people and equipment. Unresolved weaknesses in how it communicates put that layer at risk, and some fixes fall to the provider on site.",
                             "rationaleOwnerOperator":  "The SIS is the last layer of protection for people and equipment. Unresolved weaknesses in how it communicates put that layer at risk, and some fixes fall to the engineering team on site.",
                             "evidencePrompt":  "Ask for the SIS communications risk assessment or architecture review, its findings, and a record of how each was mitigated, including any mitigations the SIS supplier passed to the provider.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.05.02-BR",
                             "code":  "SP.05.02 BR",
                             "elementId":  "SP05",
                             "kind":  "BR",
                             "theme":  "NET",
                             "title":  "Safety traffic shielded from other traffic",
                             "hint":  "The provider can set up the solution so SIS safety traffic and safety functions are kept apart from the BPCS and all other traffic. SIS traffic that safety does not depend on, such as configuration downloads, status monitoring or logging, needs no such separation.",
                             "promptQuestions":  ["How do you separate SIS safety traffic from the BPCS on the systems you build?", "Which SIS to BPCS traffic do you let share the network, and who agrees that?", "Can you show me the separation design and test record from a recent SIS job?"],
                             "rationale":  "Traffic the SIS needs in order to act must not be slowed, flooded or altered by other systems, and the separation itself must not degrade safety performance.",
                             "evidencePrompt":  "Ask for network drawings showing SIS and BPCS separation, firewall or gateway rules at the boundary, and evidence that the separation was tested without harming safety communications.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.05.03-BR",
                             "code":  "SP.05.03 BR",
                             "elementId":  "SP05",
                             "kind":  "BR",
                             "theme":  "NET",
                             "title":  "External traffic cannot disturb the SIS",
                             "hint":  "Covers traffic from beyond the automation solution, remote access sessions included. The provider can configure the solution so none of it can interfere with the running SIS.",
                             "promptQuestions":  ["In your typical design, which routes from outside the solution could reach the SIS, and how do you close them?", "How do you handle remote support sessions so they cannot affect the SIS?", "Walk me through how you checked this on your last SIS project."],
                             "rationale":  "Connections from business networks and remote users are where many attacks start. The SIS has to keep working whatever arrives from outside the automation solution.",
                             "evidencePrompt":  "Ask for the boundary design and firewall rules showing that no external or remote access path reaches the SIS, with test or review records confirming it.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.05.04-BR",
                             "code":  "SP.05.04 BR",
                             "elementId":  "SP05",
                             "kind":  "BR",
                             "theme":  "NET",
                             "title":  "Non-SIS applications kept out of safety traffic",
                             "hint":  "Applications that sit outside the SIS, control system applications included, are kept from joining in with or disrupting the SIS traffic that safety functions depend on. The provider can set this up in the solution for the owner.",
                             "promptQuestions":  ["Which non-SIS applications exchange data with the SIS on your systems, and what can they send?", "How do you stop a control system application writing into safety-related communications?", "When an exception is needed, who reviews it and how is it recorded?"],
                             "rationale":  "If a control system application can send data or commands into safety-critical traffic, a fault or compromise there can reach the safety functions.",
                             "evidencePrompt":  "Ask for a data flow description showing what passes between SIS and non-SIS applications, the controls that stop safety-critical data or commands crossing, and how any exceptions were reviewed.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.05.05-BR",
                             "code":  "SP.05.05 BR",
                             "elementId":  "SP05",
                             "kind":  "BR",
                             "theme":  "NET",
                             "title":  "SIS engineering stations outside the SIS protected",
                             "hint":  "About SIS engineering workstations that sit outside the SIS, on the control system side of its interface. The provider can protect them from compromise by traffic coming from Purdue Level 3 or above.",
                             "promptQuestions":  ["Where do the SIS engineering workstations sit on your typical network, and what can reach them from Level 3?", "How do you decide which Level 3 traffic to those workstations is allowed?", "Show me the firewall rules protecting the SIS engineering workstations on a recent job."],
                             "rationale":  "These stations can change safety logic. If a host on a wider site or business network can reach them freely, an attacker has a route towards the SIS.",
                             "evidencePrompt":  "Ask for a network drawing showing where SIS engineering workstations sit, the firewall between Level 2 and Level 3, and its rules for traffic to those workstations.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.05.05-RE1",
                             "code":  "SP.05.05 RE(1)",
                             "elementId":  "SP05",
                             "kind":  "RE",
                             "parentId":  "SP.05.05-BR",
                             "theme":  "NET",
                             "title":  "In-SIS engineering stations closed to remote access",
                             "hint":  "Goes beyond SP.05.05 to the SIS engineering workstations inside the SIS boundary. The provider can protect these from compromise through remote access tools such as RDP.",
                             "promptQuestions":  ["How do you make sure no remote access route reaches an engineering workstation inside the SIS?", "What happens when a vendor asks for remote support on one of those workstations?", "Can you show me how remote access was shut off on a recent in-SIS station?"],
                             "rationale":  "Remote desktop or similar tools on a station that can program the SIS give an outsider a direct path to the safety logic.",
                             "evidencePrompt":  "Ask for the software and service lists for in-SIS engineering workstations showing remote access tools absent or disabled, and firewall rules that block remote sessions to them.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.05.06-BR",
                             "code":  "SP.05.06 BR",
                             "elementId":  "SP05",
                             "kind":  "BR",
                             "theme":  "NET",
                             "title":  "Controlled, authorised entry into the SIS",
                             "hint":  "Every access to the SIS from outside it goes through the interface to the SIS and is authorised there. The provider can arrange the solution this way, so there is one controlled way in.",
                             "promptQuestions":  ["On the systems you deliver, how does a person or system outside the SIS get access to it?", "Where is that access authorised, and who decides what is let through?", "How did you confirm there were no other ways into the SIS on your last project?"],
                             "rationale":  "Fewer physical routes into the SIS means a smaller attack surface and a single place to decide who and what is let in.",
                             "evidencePrompt":  "Ask for drawings showing the SIS interface or gateway as the only entry point, its access control configuration, and a check that no other paths exist.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.05.07-BR",
                             "code":  "SP.05.07 BR",
                             "elementId":  "SP05",
                             "kind":  "BR",
                             "theme":  "COMP",
                             "title":  "SIS functions isolated from other station software",
                             "hint":  "On SIS engineering workstations, the SIS functions they carry out are protected from compromise by any other software loaded on the same machine. The provider can apply that protection for the owner.",
                             "promptQuestions":  ["Apart from the SIS tools, what software do you allow on a SIS engineering workstation?", "How do you keep other software on that workstation from affecting the SIS tools?", "Walk me through how a new tool gets approved for one of those workstations."],
                             "rationale":  "Unvetted tools on a safety engineering station could, by accident or design, corrupt safety-related software. Limiting what runs there, and keeping it apart from the safety software, makes that less likely.",
                             "evidencePrompt":  "Ask for the installed software list and hardening baseline for SIS engineering workstations, with the provider\u0027s rule for what may be installed and how safety software is kept apart.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.05.08-BR",
                             "code":  "SP.05.08 BR",
                             "elementId":  "SP05",
                             "kind":  "BR",
                             "theme":  "NET",
                             "title":  "No unauthorised wireless in safety functions",
                             "hint":  "The provider can check that no unauthorised wireless device is used as part of a SIS safety function. Wireless that has been properly authorised is not barred by this requirement.",
                             "promptQuestions":  ["How do you check a SIS design for wireless devices before it goes live?", "Who authorises a wireless device inside a safety function, and how is that recorded?", "Tell me about a time you found wireless in a SIS, or were asked to add it."],
                             "rationale":  "Radio is not contained by fences or cabinets, so a wireless link inside a safety function opens it to attack from anyone in range.",
                             "evidencePrompt":  "Ask for the SIS architecture and device list showing no wireless links within safety functions, or the asset owner\u0027s approval where wireless is allowed, and the verification record.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.05.09-BR",
                             "code":  "SP.05.09 BR",
                             "elementId":  "SP05",
                             "kind":  "BR",
                             "theme":  "DATA",
                             "title":  "SIS configuration mode switch",
                             "hint":  "The provider can switch SIS configuration mode on and off for the owner. With the mode off, the SIS refuses configuration changes, usually because configuration messages are stopped before they reach it.",
                             "promptQuestions":  ["How is SIS configuration mode switched on and off on the systems you work on?", "Who decides when it can be enabled, and how do you make sure it is switched back off?", "Show me the record from the last time you enabled configuration mode."],
                             "rationale":  "Keeping the SIS locked except during planned work stops accidental or malicious changes to safety logic in normal operation.",
                             "evidencePrompt":  "Ask for the written procedure for enabling and disabling SIS configuration mode, the mechanism used (keyswitch or software lock), and records of its use during recent work.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.05.09-RE1",
                             "code":  "SP.05.09 RE(1)",
                             "elementId":  "SP05",
                             "kind":  "RE",
                             "parentId":  "SP.05.09-BR",
                             "theme":  "DATA",
                             "title":  "Keyswitch for SIS configuration mode",
                             "hint":  "Adds to SP.05.09: the configuration mode switch is a hardware control, such as a keyswitch, which the provider can operate and physically lock while configuration is disabled.",
                             "promptQuestions":  ["What hardware control do you use to enable SIS configuration, and where is it?", "Who holds the key, and how do you confirm it is locked once work finishes?", "Can you walk me through the last time the switch was used on site?"],
                             "rationale":  "Needing someone to turn a physical key on purpose makes an unplanned or remote change to the SIS configuration much less likely.",
                             "evidencePrompt":  "Ask to see the keyswitch on site, the procedure for operating it and the record of who holds the key.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.05.09-RE2",
                             "code":  "SP.05.09 RE(2)",
                             "elementId":  "SP05",
                             "kind":  "RE",
                             "parentId":  "SP.05.09-BR",
                             "theme":  "DATA",
                             "title":  "Independent test of the SIS lock",
                             "hint":  "Builds on SP.05.09 RE(1): the provider can arrange for an independent third party to confirm that the SIS configuration cannot be changed while the hardware switch is locked in the disabled position.",
                             "promptQuestions":  ["How have you had the SIS configuration lock independently tested on systems you deliver?", "Who would carry out that test, and what makes them independent?", "Show me the most recent report from such a test."],
                             "rationale":  "A test by someone independent of the supplier and the provider gives the asset owner more confidence that the lock blocks changes, whether the check is made before delivery or after installation.",
                             "rationaleOwnerOperator":  "A test by someone independent of the supplier and the engineering team gives the organisation more confidence that the lock blocks changes, whether the check is made before delivery or after installation.",
                             "evidencePrompt":  "Ask for a third-party verification report on the SIS configuration lock, who commissioned it, and whether it covered the delivered product or the installed system.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.06.01-BR",
                             "code":  "SP.06.01 BR",
                             "elementId":  "SP06",
                             "kind":  "BR",
                             "theme":  "CM",
                             "title":  "Accurate infrastructure drawings",
                             "hint":  "The provider can produce logical and physical drawings of the automation solution showing its network devices and its internal and external interfaces, and keep them accurate as the system changes.",
                             "promptQuestions":  ["How do you keep the network drawings in step with changes on site?", "Who checks that a drawing matches what is installed, and how often?", "Show me the current drawings for a system you look after, with their last revision."],
                             "rationale":  "Risk assessments, change reviews and incident investigations all start from the drawings. If they are wrong, every decision based on them is weaker.",
                             "evidencePrompt":  "Ask for current logical and physical network drawings under revision control, showing segments, devices, gateways and interface identifiers (IP or MAC addresses), and what triggers an update.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.06.01-RE1",
                             "code":  "SP.06.01 RE(1)",
                             "elementId":  "SP06",
                             "kind":  "RE",
                             "parentId":  "SP.06.01-BR",
                             "theme":  "CM",
                             "title":  "As-built connection and configuration records current",
                             "hint":  "Extends SP.06.01 to the as-built and installed equipment records: the provider keeps current how each device is connected and how it is configured.",
                             "promptQuestions":  ["How do the as-built connection and configuration records get updated after a change?", "What happens when someone on site finds a device that does not match the records?", "Pick a device on a recent job and show me its connection and configuration record."],
                             "rationale":  "When a device fails or behaves oddly, the team needs to know its address, its switch port and the exact configuration it should be running.",
                             "evidencePrompt":  "Ask for as-built connection schedules and configuration records for a sample of devices (address, switch and port, configuration file), and compare them with what is installed.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.06.02-BR",
                             "code":  "SP.06.02 BR",
                             "elementId":  "SP06",
                             "kind":  "BR",
                             "theme":  "CM",
                             "title":  "Asset inventory register",
                             "hint":  "For the devices and software in the solution that it is responsible for, the provider can build and keep up an inventory register, including version and serial numbers.",
                             "promptQuestions":  ["How do you build the inventory for a new system, and who owns it after handover?", "How does the register change when you patch or replace a device?", "Can you show me a recent register so we can match a few entries to what is installed?"],
                             "rationale":  "Without an accurate register the asset owner cannot spot unauthorised components or tell quickly whether a newly published vulnerability affects the site.",
                             "rationaleOwnerOperator":  "Without an accurate register the organisation cannot spot unauthorised components or tell quickly whether a newly published vulnerability affects the site.",
                             "evidencePrompt":  "Ask for the inventory register for the provider\u0027s scope and how it is kept current, and spot check entries against installed equipment and software versions.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.06.03-BR",
                             "code":  "SP.06.03 BR",
                             "elementId":  "SP06",
                             "kind":  "BR",
                             "theme":  "CM",
                             "title":  "Device settings checked against approved values",
                             "hint":  "Wired and wireless control and instrumentation devices can be checked by the provider to confirm they hold their approved configuration values.",
                             "promptQuestions":  ["After a download, how do you confirm a controller or instrument is running its approved configuration?", "Where do the approved values come from, and who signs them off?", "Walk me through the last configuration check you did on a wireless device."],
                             "rationale":  "Checking settings against an approved baseline catches download errors and unauthorised changes before they affect the process.",
                             "evidencePrompt":  "Ask for approved configuration baselines and records of verification after download or change, for example comparison reports or witnessed checks from an engineering workstation.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.07.01-BR",
                             "code":  "SP.07.01 BR",
                             "elementId":  "SP07",
                             "kind":  "BR",
                             "theme":  "NET",
                             "title":  "Accepted remote access applications only",
                             "hint":  "Any remote access application used in the automation solution has to be one commonly accepted by both the security and industrial automation communities. The provider can check this for the owner.",
                             "promptQuestions":  ["Which remote access tools do you use or recommend for the systems you support?", "How do you decide a remote access tool is acceptable for an industrial site?", "What do you do when you find an unapproved remote tool on a system?"],
                             "rationale":  "Obscure or unsupported remote access tools often lack basic protections and patches, and give the asset owner little assurance about who is connecting.",
                             "rationaleOwnerOperator":  "Obscure or unsupported remote access tools often lack basic protections and patches, and give the organisation little assurance about who is connecting.",
                             "evidencePrompt":  "Ask for the list of remote access applications in use, the provider\u0027s basis for accepting each one, and evidence that unapproved tools are not installed.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.07.02-BR",
                             "code":  "SP.07.02 BR",
                             "elementId":  "SP07",
                             "kind":  "BR",
                             "theme":  "NET",
                             "title":  "Remote access set-up and use instructions",
                             "hint":  "The provider can give the owner detailed instructions for installing, configuring, running and shutting down the remote access applications to be used in the solution.",
                             "promptQuestions":  ["What instructions do you give the owner for the remote access tools you use?", "How would the owner\u0027s staff end a remote session without your help?", "Show me the instructions you handed over on a recent job."],
                             "rationale":  "The asset owner must be able to set up remote access safely and to end any connection itself.",
                             "rationaleOwnerOperator":  "The organisation must be able to set up remote access safely and to end any connection when it chooses.",
                             "evidencePrompt":  "Ask for the provider\u0027s remote access instructions covering installation, configuration, operation and termination, and confirm that the asset owner can end sessions without the provider.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.07.03-BR",
                             "code":  "SP.07.03 BR",
                             "elementId":  "SP07",
                             "kind":  "BR",
                             "theme":  "NET",
                             "title":  "Each proposed remote connection declared",
                             "hint":  "For each remote connection it proposes, the provider can tell the owner what it is for, which application it uses, how it will be made, and who and where the remote client is.",
                             "promptQuestions":  ["When you propose a remote connection, what do you tell the owner about it?", "How does the owner learn who will be on the other end and where they are?", "Can you show me a recent remote connection request you sent to an owner?"],
                             "rationale":  "The asset owner can only approve or refuse remote access sensibly if it knows who will connect, from where and by what route.",
                             "rationaleOwnerOperator":  "Remote access can only be approved or refused sensibly if the person deciding knows who will connect, from where and by what route.",
                             "evidencePrompt":  "Ask for the remote connection requests or register showing, for each connection, its purpose, application, route (for example VPN over the internet) and the client\u0027s location and identity.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.07.04-BR",
                             "code":  "SP.07.04 BR",
                             "elementId":  "SP07",
                             "kind":  "BR",
                             "theme":  "NET",
                             "title":  "Owner approval before each remote connection",
                             "hint":  "Each remote access connection needs the owner\u0027s approval before it is used. The provider can obtain that approval every time and stick to connections that have been approved.",
                             "promptQuestions":  ["How do you get the owner\u0027s approval before a remote session starts?", "What stops an engineer connecting when approval has not come through?", "Walk me through the approval trail for your most recent remote session."],
                             "rationale":  "Approval keeps the asset owner in control of who reaches the automation solution and when, whether the link is user to system, system to system or by modem.",
                             "rationaleOwnerOperator":  "Approval keeps the organisation in control of who reaches the automation solution and when, whether the link is user to system, system to system or by modem.",
                             "evidencePrompt":  "Ask for approval records (permits, tickets or logs) for recent remote sessions, and match them against connection logs to show none took place without approval.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.07.04-RE1",
                             "code":  "SP.07.04 RE(1)",
                             "elementId":  "SP07",
                             "kind":  "RE",
                             "parentId":  "SP.07.04-BR",
                             "theme":  "NET",
                             "title":  "Remote sessions over public networks protected",
                             "hint":  "Goes beyond SP.07.04: when the provider\u0027s own remote access to the solution crosses the internet or another public network, for example from its offices, it protects that connection to the level the owner requires.",
                             "promptQuestions":  ["How are your remote connections protected when they cross the internet?", "How do you find out the owner\u0027s protection requirements, and what if your set-up falls short?", "Show me how a remote engineer authenticates on a typical connection."],
                             "rationale":  "Remote support from the provider\u0027s own offices crosses networks nobody on site controls. Without protection the session can be intercepted or hijacked.",
                             "rationaleOwnerOperator":  "Remote support from offices away from the site crosses networks nobody on site controls. Without protection the session can be intercepted or hijacked.",
                             "evidencePrompt":  "Ask for the remote access architecture showing the VPN or equivalent, the authentication used for remote clients, and the asset owner\u0027s stated protection requirements.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.08.01-BR",
                             "code":  "SP.08.01 BR",
                             "elementId":  "SP08",
                             "kind":  "BR",
                             "theme":  "EVENT",
                             "title":  "Incident detection, reporting and response",
                             "hint":  "The provider can configure the solution to handle cyber security incidents, settling which compromises and incidents are detected, which are reported to the owner and which need a response. A response can include supporting an incident response team.",
                             "promptQuestions":  ["How do you agree with the owner which incidents on the system get reported to them?", "What kind of response do you provide, and how do you support the owner\u0027s incident team?", "Walk me through a recent incident or exercise from detection to close."],
                             "rationale":  "Without agreed rules on what counts as an incident and who is told, attacks on the system can go unnoticed or unanswered, and the asset owner loses sight of its security risk.",
                             "rationaleOwnerOperator":  "Without agreed rules on what counts as an incident and who is told, attacks on the system can go unnoticed or unanswered, and the organisation loses sight of its security risk.",
                             "evidencePrompt":  "Ask for the incident handling procedure for this automation solution, covering the detection criteria and the reporting triggers and contacts agreed with the asset owner, and for records of a recent incident or exercise taken through to closure.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.08.01-RE1",
                             "code":  "SP.08.01 RE(1)",
                             "elementId":  "SP08",
                             "kind":  "RE",
                             "parentId":  "SP.08.01-BR",
                             "theme":  "EVENT",
                             "title":  "Automatic reporting of detected compromises",
                             "hint":  "Adds to SP.08.01: compromises the solution detects automatically are reported through an interface the owner can reach, of a kind commonly accepted in security and industrial automation. The provider can configure this.",
                             "promptQuestions":  ["When the system detects a compromise automatically, how does the owner find out?", "Which interface or format do you use to pass those alerts on, and why that one?", "Can you show me a test where an automatic alert reached the owner?"],
                             "rationale":  "If detected compromises arrive over an interface the asset owner already watches, such as a SIEM feed, they are seen and acted on whether or not they turn into a declared incident.",
                             "rationaleOwnerOperator":  "If detected compromises arrive over an interface the organisation already watches, such as a SIEM feed, they are seen and acted on whether or not they turn into a declared incident.",
                             "evidencePrompt":  "Ask to see the configuration that forwards automatically detected compromises, the interface and format used (for example syslog to a SIEM), and a test record showing an alert reaching the asset owner.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.08.02-BR",
                             "code":  "SP.08.02 BR",
                             "elementId":  "SP08",
                             "kind":  "BR",
                             "theme":  "EVENT",
                             "title":  "Audit logging of security events",
                             "hint":  "All security-related events, user and account management activity included, are written to an audit log and kept for as many days as the owner specifies. The provider can set the solution up to do this.",
                             "promptQuestions":  ["Which security events do you configure the system to log?", "How do you find out how long the owner wants logs kept, and where is that set?", "Show me an audit log extract from a system you delivered."],
                             "rationale":  "An audit trail shows who did what and when, supports forensic work and event correlation, and makes it hard for anyone to deny an action they took on the system.",
                             "evidencePrompt":  "Ask for the logging configuration standard, the list of security events captured, the retention period set against the asset owner\u0027s requirement, and a sample audit log extract from a delivered system.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.08.02-RE1",
                             "code":  "SP.08.02 RE(1)",
                             "elementId":  "SP08",
                             "kind":  "RE",
                             "parentId":  "SP.08.02-BR",
                             "theme":  "EVENT",
                             "title":  "Security events available over standard interfaces",
                             "hint":  "Builds on SP.08.02: the solution is configured so security-related data and events can be collected through one or more commonly accepted interfaces, such as syslog or SNMP.",
                             "promptQuestions":  ["Which interfaces do you set up for collecting security events, and on which platforms?", "How do you agree the interface with the owner\u0027s monitoring team?", "Show me events from one of your systems arriving at an owner\u0027s collector."],
                             "rationale":  "Standard interfaces let the asset owner feed events into off-the-shelf monitoring and analysis tools without bespoke integration.",
                             "rationaleOwnerOperator":  "Standard interfaces let the organisation feed events into off-the-shelf monitoring and analysis tools without bespoke integration.",
                             "evidencePrompt":  "Ask which interfaces the provider configures for security event collection, how they are set up on each platform type, and evidence of events arriving at the asset owner\u0027s collector.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.08.02-RE2",
                             "code":  "SP.08.02 RE(2)",
                             "elementId":  "SP08",
                             "kind":  "RE",
                             "parentId":  "SP.08.02-BR",
                             "theme":  "EVENT",
                             "title":  "Security logging tested and verified",
                             "hint":  "A check on SP.08.02: the provider can verify that security-related events do get written to the audit log, for example by triggering test events during acceptance testing.",
                             "promptQuestions":  ["Before handover, how do you test that security events reach the audit log?", "Which events do you trigger in that test, and who witnesses it?", "Can you show me a completed test record with the matching log entries?"],
                             "rationale":  "Logging that has never been tested often fails without anyone noticing. A demonstration gives the asset owner confidence that the audit trail will be there when an investigation needs it.",
                             "rationaleOwnerOperator":  "Logging that has never been tested often fails without anyone noticing. A demonstration gives the organisation confidence that the audit trail will be there when an investigation needs it.",
                             "evidencePrompt":  "Ask for the logging verification procedure and a completed test record, such as a FAT or SAT sheet showing simulated security events and the matching audit log entries.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.08.03-BR",
                             "code":  "SP.08.03 BR",
                             "elementId":  "SP08",
                             "kind":  "BR",
                             "theme":  "EVENT",
                             "title":  "Logging and alerting of process events",
                             "hint":  "As the owner requires, the provider can configure the solution to log process events and alert operators to them. These include state, operating condition and configuration changes, whether made by hand or automatically.",
                             "promptQuestions":  ["How do you agree with the owner which process events get logged and alarmed?", "How are automatic changes, made without an operator, recorded alongside manual ones?", "Show me an event journal with configuration changes from a recent system."],
                             "rationale":  "Records of setpoint and configuration changes, manual or automatic, help with forensics and can reveal tampering with the process that security logs alone would miss.",
                             "evidencePrompt":  "Ask for the alarm and event configuration specification agreed with the asset owner, how operator notifications are set up, and a sample event journal showing configuration and state changes.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.08.03-RE1",
                             "code":  "SP.08.03 RE(1)",
                             "elementId":  "SP08",
                             "kind":  "RE",
                             "parentId":  "SP.08.03-BR",
                             "theme":  "EVENT",
                             "title":  "Protected reporting of alarms and events",
                             "hint":  "Extends SP.08.03: alarms, alerts and events are sent on securely, through an interface commonly accepted in security and industrial automation. The provider can configure the solution this way.",
                             "promptQuestions":  ["Where do alarms and events go when they leave the system, and over what protocol?", "How is that traffic protected from being altered or read on the way?", "Walk me through alarm forwarding working on a system you delivered."],
                             "rationale":  "Alarm and event data sent off the system can be altered or read in transit. Protecting it keeps the central record trustworthy and avoids leaking process information.",
                             "evidencePrompt":  "Ask how alarm and event forwarding is configured, which protocol and protections are used (for example authenticated, encrypted transport), and evidence of it working on a delivered system.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.08.04-BR",
                             "code":  "SP.08.04 BR",
                             "elementId":  "SP08",
                             "kind":  "BR",
                             "theme":  "AVAIL",
                             "title":  "Event storm limits documented",
                             "hint":  "A document for the owner: the provider can describe in writing how well the solution copes with an event storm, when very large numbers of events arrive at nearly the same time.",
                             "promptQuestions":  ["What do you tell the owner about how the system behaves in an event storm?", "How did you establish those limits, by testing or from product supplier data?", "Show me the event storm description you gave an owner most recently."],
                             "rationale":  "Event storms can overload controllers, networks and consoles and act as a denial of service. Knowing the limits lets the asset owner judge the risk and plan around it.",
                             "rationaleOwnerOperator":  "Event storms can overload controllers, networks and consoles and act as a denial of service. Knowing the limits lets the organisation judge the risk and plan around it.",
                             "evidencePrompt":  "This is a deliverable. Ask for the event storm capability statement for the automation solution, how its limits were established (for example from robustness or stress test results) and when it was last updated.",
                             "deliverableDoc":  true,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.09.01-BR",
                             "code":  "SP.09.01 BR",
                             "elementId":  "SP09",
                             "kind":  "BR",
                             "theme":  "USER",
                             "title":  "Centralised account management",
                             "hint":  "For a multi-node system, the provider can set up one account database, possibly distributed or redundant, for user and service accounts. Only authorised users get accounts, they can be managed from more than one place, and password and privilege settings are enforced on each node.",
                             "promptQuestions":  ["How do you set up account management on a multi-node system you deliver?", "Who is allowed to create accounts in that directory?", "Walk me through how a password policy change reached every node on a recent job."],
                             "rationale":  "When accounts are managed separately on each machine, they drift out of step, and people are either locked out or keep access that should have been removed. A central account store keeps access consistent.",
                             "evidencePrompt":  "Ask how account management is designed for multi-node systems (for example a domain or LDAP directory), who can create accounts, where they can be managed from, and how settings reach each node.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.09.02-BR",
                             "code":  "SP.09.02 BR",
                             "elementId":  "SP09",
                             "kind":  "BR",
                             "theme":  "USER",
                             "title":  "Individual accounts for each user",
                             "hint":  "Each person who uses the automation solution gets an account of their own, which the provider can create and keep maintained, so no user has to work under a shared login.",
                             "promptQuestions":  ["How do you set up user accounts when you hand a system over?", "What do you do when a site asks for a shared operator login?", "Show me the user account list from a system you delivered recently."],
                             "rationale":  "Shared logins hide who did what. Individual accounts let actions be traced to a person and let access be withdrawn from one user without affecting the others.",
                             "evidencePrompt":  "Ask for the account creation procedure, the current user account list for a delivered system, and how the provider checks that no generic or shared logins are in use.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.09.02-RE1",
                             "code":  "SP.09.02 RE(1)",
                             "elementId":  "SP09",
                             "kind":  "RE",
                             "parentId":  "SP.09.02-BR",
                             "theme":  "USER",
                             "title":  "Default accounts listed with reset instructions",
                             "hint":  "Adds a document to SP.09.02: the provider hands the owner a list of every default user and service account installed in the solution, with the tools and steps the owner can use to set or reset each password.",
                             "promptQuestions":  ["How do you find all the default and service accounts in a solution before handover?", "How would the owner reset a service account password without breaking the services that use it?", "Show me the account list you gave the owner on your last project."],
                             "rationale":  "Hidden accounts and passwords that cannot be changed are a common way in. A full list with reset steps lets the asset owner take control of every credential, including service logons.",
                             "rationaleOwnerOperator":  "Hidden accounts and passwords that cannot be changed are a common way in. A full list with reset steps lets the organisation take control of every credential, including service logons.",
                             "evidencePrompt":  "This is a deliverable. Ask for the register of default user and service accounts with instructions for changing their passwords, and check that it also covers the services and processes that store those passwords and must be updated with them.",
                             "deliverableDoc":  true,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.09.02-RE2",
                             "code":  "SP.09.02 RE(2)",
                             "elementId":  "SP09",
                             "kind":  "RE",
                             "parentId":  "SP.09.02-BR",
                             "theme":  "USER",
                             "title":  "Generated accounts and passwords unique",
                             "hint":  "Builds on SP.09.02 for systems that create accounts or passwords automatically: each generated account and password for an individual user must be unique. Operator and service group accounts are outside this.",
                             "promptQuestions":  ["Which parts of your solution generate accounts or passwords automatically?", "How do you stop two users being given the same generated password?", "Can you show me how the generator handled two recent users?"],
                             "rationale":  "If generated passwords repeat, learning one user\u0027s credentials opens other accounts. Unique values keep a single disclosure contained.",
                             "evidencePrompt":  "Ask how accounts and passwords are generated, what check prevents duplicates, and a sample showing generated credentials for different users. Mark N/A if the system does not generate them.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.09.02-RE3",
                             "code":  "SP.09.02 RE(3)",
                             "elementId":  "SP09",
                             "kind":  "RE",
                             "parentId":  "SP.09.02-BR",
                             "theme":  "USER",
                             "title":  "Essential accounts set never to expire",
                             "hint":  "An extension of SP.09.02 for accounts operations depend on. Service, auto-login and operator accounts, others needed for essential functions or continuous running, and any the owner names, are set so they never expire or disable themselves.",
                             "promptQuestions":  ["Which accounts do you treat as essential to keep running, and who agrees that list?", "How are expiry and lockout configured on those accounts?", "Show me the expiry settings on an operator account from a recent system."],
                             "rationale":  "An operator or service account that locks itself out can stop a process display or a running service. Keeping these accounts permanent avoids a self-inflicted loss of control.",
                             "evidencePrompt":  "Ask for the list of accounts treated as essential, the expiry and lockout settings applied to them, and the risk assessment record that accepts non-expiring accounts.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.09.02-RE4",
                             "code":  "SP.09.02 RE(4)",
                             "elementId":  "SP09",
                             "kind":  "RE",
                             "parentId":  "SP.09.02-BR",
                             "theme":  "USER",
                             "title":  "Built-in administrator disabled or renamed",
                             "hint":  "Goes further than SP.09.02 on the built-in administrator account. The provider can disable it, and where that is not possible, rename it or otherwise make it hard to exploit.",
                             "promptQuestions":  ["What do you do with the built-in administrator account during hardening?", "When it cannot be disabled, what do you do instead, and how is that recorded?", "Show me its state on a system you delivered recently."],
                             "rationale":  "The built-in administrator is a well-known target for attackers and malware. Disabling it is safer than renaming it, because a renamed account keeps the same underlying identifier.",
                             "evidencePrompt":  "Ask for the hardening procedure covering the built-in administrator, and evidence from a delivered system showing it disabled, or renamed with the reason it could not be disabled.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.09.03-BR",
                             "code":  "SP.09.03 BR",
                             "elementId":  "SP09",
                             "kind":  "BR",
                             "theme":  "USER",
                             "title":  "Unused default accounts removed",
                             "hint":  "Default accounts the system does not use, whether they come with the operating system, the control system or other software, are removed or disabled by the provider as part of its work for the owner.",
                             "promptQuestions":  ["How do you work out which default accounts a delivered system has no use for?", "How do you catch default accounts that come back after a rebuild or reinstall?", "Walk me through the account list on a node you hardened recently."],
                             "rationale":  "Built-in accounts reappear whenever a computer is added or software is reinstalled. Left in place they give an attacker a known way in that nobody is watching.",
                             "evidencePrompt":  "Ask for the hardening checklist covering default accounts, how it is reapplied after a rebuild or reinstall, and an account listing from a delivered node showing what was removed or disabled.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.09.04-BR",
                             "code":  "SP.09.04 BR",
                             "elementId":  "SP09",
                             "kind":  "BR",
                             "theme":  "USER",
                             "title":  "Accounts removed when no longer needed",
                             "hint":  "The provider can take user accounts off the system once nobody needs them. That covers temporary accounts the provider controls, such as integration or maintenance logins, and accounts for its own staff who are no longer assigned to the solution.",
                             "promptQuestions":  ["How do you find out that one of your engineers has moved off this site?", "Who removes temporary maintenance accounts at the end of a job?", "Show me the last time you removed accounts after a site visit."],
                             "rationale":  "Leftover provider accounts are an easy route in for an attacker, and the asset owner may not know they exist. Removing them promptly keeps access limited to current need.",
                             "rationaleOwnerOperator":  "Accounts left over from past work are an easy route in for an attacker, and nobody may know they still exist. Removing them promptly keeps access limited to current need.",
                             "evidencePrompt":  "Ask for the account removal procedure, how it links to staff leaving the project and to telling the asset owner, and records showing temporary accounts removed after recent work.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.09.04-RE1",
                             "code":  "SP.09.04 RE(1)",
                             "elementId":  "SP09",
                             "kind":  "RE",
                             "parentId":  "SP.09.04-BR",
                             "theme":  "USER",
                             "title":  "Account removal report after site work",
                             "hint":  "Adds proof to SP.09.04. After integration or maintenance work, the provider can produce a report from the audit log showing that the accounts used for that work have been removed if they are no longer needed.",
                             "promptQuestions":  ["What do you give the owner at the end of a maintenance visit about the accounts you used?", "Where does that report draw its data from?", "Show me a close-out report from a recent job."],
                             "rationale":  "A report drawn from the audit log shows the asset owner that the provider has not left working accounts behind after a job.",
                             "rationaleOwnerOperator":  "A report drawn from the audit log shows that no working accounts were left behind after a job.",
                             "evidencePrompt":  "Ask for an example close-out report from a recent integration or maintenance visit, with the audit log entries showing the accounts used and their removal.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.09.05-BR",
                             "code":  "SP.09.05 BR",
                             "elementId":  "SP09",
                             "kind":  "BR",
                             "theme":  "USER",
                             "title":  "Password complexity configurable",
                             "hint":  "Password policies on the solution can be set by the provider to at least the minimum complexity that security and automation practitioners both accept, for example a minimum length and a mix of character types.",
                             "promptQuestions":  ["What password complexity do you configure on the systems you deliver?", "Where a device cannot enforce that complexity, how do you handle it?", "How do you apply the owner\u0027s own policy when it is stricter than yours?"],
                             "rationale":  "Complex passwords are harder to guess or crack. Being able to apply the asset owner\u0027s policy across the system avoids weak local settings left on individual nodes.",
                             "rationaleOwnerOperator":  "Complex passwords are harder to guess or crack. Being able to apply the organisation\u0027s policy across the system avoids weak local settings left on individual nodes.",
                             "evidencePrompt":  "Ask for the password policy settings applied to delivered systems (length, character sets) and how they are aligned with the asset owner\u0027s policy, for example through group policy.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.09.06-BR",
                             "code":  "SP.09.06 BR",
                             "elementId":  "SP09",
                             "kind":  "BR",
                             "theme":  "USER",
                             "title":  "Password expiry configurable",
                             "hint":  "The provider can set passwords on local accounts and on system-wide accounts, such as a domain, to expire automatically after a period the owner chooses.",
                             "promptQuestions":  ["How do you set password expiry for local accounts compared with domain accounts?", "Where does the expiry period come from on a typical job?", "Show me the expiry setting on a system you handed over recently."],
                             "rationale":  "A password that never changes has more time to be leaked or discovered. Regular expiry limits how long a stolen password stays useful to an attacker.",
                             "evidencePrompt":  "Ask for the expiry settings for local and domain accounts, where the period comes from in the asset owner\u0027s policy, and handover or maintenance records showing the setting was checked.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.09.06-RE1",
                             "code":  "SP.09.06 RE(1)",
                             "elementId":  "SP09",
                             "kind":  "RE",
                             "parentId":  "SP.09.06-BR",
                             "theme":  "USER",
                             "title":  "Warning before password expiry",
                             "hint":  "On top of SP.09.06, users are prompted to change their password a set number of days before it expires, with the number chosen by the owner. Passwords that never expire are outside this.",
                             "promptQuestions":  ["How far ahead of expiry are users warned on the systems you configure?", "Who decides the number of days, and where is it recorded?", "Show me the warning setting on a recent system."],
                             "rationale":  "A warning gives users time to change a password before it lapses, so operators are not locked out at a bad moment. It does not apply to passwords that never expire.",
                             "evidencePrompt":  "Ask to see the expiry warning setting on a delivered system and the asset owner requirement it was configured to meet.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.09.07-BR",
                             "code":  "SP.09.07 BR",
                             "elementId":  "SP09",
                             "kind":  "BR",
                             "theme":  "USER",
                             "title":  "Default passwords changed",
                             "hint":  "Default passwords get changed by the provider whenever the owner requires it, for example at installation or after a device has been reset.",
                             "promptQuestions":  ["At which points in a job do you change default passwords?", "How do you cover devices whose defaults come back after a full reset?", "Show me a completed checklist from a recent installation."],
                             "rationale":  "Default passwords for many products are published or widely known. Leaving them in place gives anyone with that knowledge direct access to the system.",
                             "evidencePrompt":  "Ask for the procedure for changing default passwords, the points at which it is applied (install, reinstall, reset, recovery), and a completed checklist from a recent job.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.09.08-BR",
                             "code":  "SP.09.08 BR",
                             "elementId":  "SP09",
                             "kind":  "BR",
                             "theme":  "USER",
                             "title":  "Password reuse blocked",
                             "hint":  "To stop password reuse, the provider can configure the policy so users cannot pick any of their previous few passwords, with the number remembered set by the owner.",
                             "promptQuestions":  ["How many previous passwords do your systems remember, and who set that number?", "Which devices in the solution cannot keep a password history?", "Show me the history setting on a delivered system."],
                             "rationale":  "Without a history rule, a user can change a password and switch straight back, so the change achieves nothing and an old leaked password stays valid.",
                             "evidencePrompt":  "Ask to see the password history setting on a delivered system, the asset owner value it reflects, and how the provider verifies it after configuration.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.09.08-RE1",
                             "code":  "SP.09.08 RE(1)",
                             "elementId":  "SP09",
                             "kind":  "RE",
                             "parentId":  "SP.09.08-BR",
                             "theme":  "USER",
                             "title":  "Minimum password age enforced",
                             "hint":  "Supports SP.09.08 with a minimum password age: users cannot change their password more often than once every so many days, with the number set by the owner.",
                             "promptQuestions":  ["What minimum password age do you configure, and where does the value come from?", "How does a user get an urgent password change if the minimum age blocks them?"],
                             "rationale":  "A minimum age stops users cycling through several changes in a row to get back to a favourite password, which would defeat the reuse rule.",
                             "evidencePrompt":  "Ask to see the minimum password age setting on a delivered system and the asset owner requirement behind it.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.09.09-BR",
                             "code":  "SP.09.09 BR",
                             "elementId":  "SP09",
                             "kind":  "BR",
                             "theme":  "USER",
                             "title":  "Record of passwords shared with the provider",
                             "hint":  "Where the owner has approved sharing certain account passwords with the provider, the provider can keep a secure, up-to-date record of those accounts.",
                             "promptQuestions":  ["Which of the owner\u0027s passwords does your team hold for this site?", "How do you keep that record protected and current?", "Who in your organisation or among your subcontractors can see it?"],
                             "rationale":  "Unmanaged shared passwords leave the asset owner unsure who can get into the system. A protected log of holders, including subcontractors, keeps that knowledge in one place.",
                             "rationaleOwnerOperator":  "Unmanaged shared passwords leave the organisation unsure who can get into the system. A protected log of holders, including subcontractors, keeps that knowledge in one place.",
                             "evidencePrompt":  "Ask to see the shared password register, how it is protected from unauthorised reading or change, how it is kept current, and whether it lists subcontractors and consultants holding passwords.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.09.09-RE1",
                             "code":  "SP.09.09 RE(1)",
                             "elementId":  "SP09",
                             "kind":  "RE",
                             "parentId":  "SP.09.09-BR",
                             "theme":  "USER",
                             "title":  "Reporting shared passwords for change",
                             "hint":  "Extends SP.09.09. The provider tells the owner about shared passwords that no longer need to be shared, have been knowingly disclosed or are known to be compromised, and helps the owner change them as needed.",
                             "promptQuestions":  ["How would you tell the owner if one of their shared passwords had been exposed?", "What prompts you to report that a shared password is no longer needed?", "Show me the last notification of this kind you sent."],
                             "rationale":  "Passwords shared during commissioning, testing or fault finding tend to linger. Reporting them promptly, along with any suspected compromise, lets the asset owner change them before they are misused.",
                             "rationaleOwnerOperator":  "Passwords shared during commissioning, testing or fault finding tend to linger. Reporting them promptly, along with any suspected compromise, lets them be changed before they are misused.",
                             "evidencePrompt":  "Ask for the procedure for reporting shared or compromised passwords, examples of notifications sent to asset owners, and records of the provider supporting the password changes.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.10.01-BR",
                             "code":  "SP.10.01 BR",
                             "elementId":  "SP10",
                             "kind":  "BR",
                             "theme":  "COMP",
                             "title":  "Anti-malware setup instructions",
                             "hint":  "A document for the owner: written instructions for installing, configuring and updating the anti-malware the provider has tested and verified for this automation solution.",
                             "promptQuestions":  ["Which anti-malware products have you tested with this control system?", "How do your instructions change when a new product version comes out?", "Show me the instructions you gave the owner on a recent project."],
                             "rationale":  "Without guidance tied to a tested product, the owner may install or tune anti-malware in a way that upsets control software, or leaves gaps the provider never checked.",
                             "rationaleOwnerOperator":  "Without guidance tied to a tested product, anti-malware may be installed or tuned in a way that upsets control software, or leaves gaps nobody checked.",
                             "evidencePrompt":  "This is a deliverable. Ask for the instructions for installing, configuring and updating anti-malware on the automation solution, which products were tested and on which platforms, and when the instructions were last revised.",
                             "deliverableDoc":  true,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.10.02-BR",
                             "code":  "SP.10.02 BR",
                             "elementId":  "SP10",
                             "kind":  "BR",
                             "theme":  "COMP",
                             "title":  "Anti-malware installed, configured and current",
                             "hint":  "Anti-malware on the solution is installed, updated and configured by the provider to its own approved procedure, as agreed with the owner. Definition files go in within the agreed period and the settings are kept current.",
                             "promptQuestions":  ["What update window for definition files have you agreed with the owner?", "How do you know when a definition update has missed that window?", "Show me the update log for one platform on a recent job."],
                             "rationale":  "Anti-malware that is out of date or wrongly set gives false comfort. An agreed update window also tells the owner how long a new threat could go unchecked.",
                             "rationaleOwnerOperator":  "Anti-malware that is out of date or wrongly set gives false comfort. A set update window also shows how long a new threat could go unchecked.",
                             "evidencePrompt":  "Ask for installation and configuration records per platform, the agreed timeframe for loading definition updates, and update logs showing it was met. Where allowlisting is used, ask for the change history of the allowlist.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.10.02-RE1",
                             "code":  "SP.10.02 RE(1)",
                             "elementId":  "SP10",
                             "kind":  "RE",
                             "parentId":  "SP.10.02-BR",
                             "theme":  "COMP",
                             "title":  "Per-component anti-malware status record",
                             "hint":  "Adds a document to SP.10.02. For each component the provider is responsible for, a maintained record of whether anti-malware is installed or cannot be, its current settings, the approved definition status and other measures used against infection.",
                             "promptQuestions":  ["How do you keep the per-component anti-malware record current as the system changes?", "Which components cannot run anti-malware, and what protects them instead?", "Show me that record for a recent system."],
                             "rationale":  "The owner needs to see where protection is missing or weaker and what stands in for it, so that each unprotected device is a known, managed exception.",
                             "rationaleOwnerOperator":  "The organisation needs to see where protection is missing or weaker and what stands in for it, so that each unprotected device is a known, managed exception.",
                             "evidencePrompt":  "This is a deliverable. Ask for the anti-malware status document covering each component, and check a sample of entries against the live systems, including components recorded as unable to run anti-malware and the compensating measures listed for them.",
                             "deliverableDoc":  true,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.10.03-BR",
                             "code":  "SP.10.03 BR",
                             "elementId":  "SP10",
                             "kind":  "BR",
                             "theme":  "COMP",
                             "title":  "Anti-malware detection tested on request",
                             "hint":  "When the owner asks, the provider can show that the installed anti-malware detects known malware and handles it properly. New zero-day malware is outside this.",
                             "promptQuestions":  ["How do you test that anti-malware is working when an owner asks?", "What result tells you the test passed on each platform?", "When did an owner last ask you to run this test?"],
                             "rationale":  "A test on demand confirms the protection is active and set to act. It cannot prove cover against malware nobody has seen yet.",
                             "evidencePrompt":  "Ask for the test method used (such as an EICAR test file, an IDS/IPS check or an allowlisting test), records of tests run at the owner\u0027s request, and the result seen on each platform tested.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.10.04-BR",
                             "code":  "SP.10.04 BR",
                             "elementId":  "SP10",
                             "kind":  "BR",
                             "theme":  "COMP",
                             "title":  "Definition file approval and status reporting",
                             "hint":  "This is a document for the owner describing how the provider evaluates and approves new definition files, and how it reports each file\u0027s applicability and approval state within an agreed number of days of release.",
                             "promptQuestions":  ["How do you check that a new definition file is safe for this control system?", "How many days after release do you report its status, and who agreed that?", "Show me a recent definition status report."],
                             "rationale":  "Definition files can occasionally clash with control software. The owner needs to know quickly which ones are safe to load, for which components, and which have been held back.",
                             "rationaleOwnerOperator":  "Definition files can occasionally clash with control software. The organisation needs to know quickly which ones are safe to load, for which components, and which have been held back.",
                             "evidencePrompt":  "This is a deliverable. Ask for the document describing how definition files are evaluated, approved and reported on, and for recent status reports showing applicability, approval state and the date sent, against the agreed number of days.",
                             "deliverableDoc":  true,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.10.05-BR",
                             "code":  "SP.10.05 BR",
                             "elementId":  "SP10",
                             "kind":  "BR",
                             "theme":  "COMP",
                             "title":  "Supplied equipment checked for malware",
                             "hint":  "Before anything it supplies goes into use in the solution, workstations included, the provider can check it and confirm it is free of known malware.",
                             "promptQuestions":  ["How do you check new or repaired equipment for malware before it goes on site?", "What do you rely on from the vendor, and how do you know it was done?", "Show me the scan record for something you supplied recently."],
                             "rationale":  "New or repaired equipment is a common way for malware to get past site defences. Checking it on the way in costs far less than cleaning up an infected control network.",
                             "evidencePrompt":  "Ask for the pre-use scanning or verification procedure, scan records for recently supplied equipment, and any supply chain assurances relied on, such as scans the control system vendor runs before delivery.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.10.05-RE1",
                             "code":  "SP.10.05 RE(1)",
                             "elementId":  "SP10",
                             "kind":  "RE",
                             "parentId":  "SP.10.05-BR",
                             "theme":  "COMP",
                             "title":  "Dedicated portable media for site work",
                             "hint":  "Adds a rule to SP.10.05 for the provider\u0027s own portable media. Media it uses for testing, commissioning or maintenance of this system is kept for that purpose and used for nothing else.",
                             "promptQuestions":  ["How do your engineers get USB sticks for site work?", "What stops a site stick being used in the office?", "Show me how dedicated media is labelled and logged."],
                             "rationale":  "A USB stick that also visits office laptops or other customers\u0027 sites can carry infection between them. Keeping media dedicated limits where it can pick malware up.",
                             "rationaleOwnerOperator":  "A USB stick that also visits office laptops or other sites can carry infection between them. Keeping media dedicated limits where it can pick malware up.",
                             "evidencePrompt":  "Ask for the portable media policy and a register or labelling scheme for dedicated media, and ask field staff how media is stored, issued and kept apart from general use.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.10.05-RE2",
                             "code":  "SP.10.05 RE(2)",
                             "elementId":  "SP10",
                             "kind":  "RE",
                             "parentId":  "SP.10.05-BR",
                             "theme":  "COMP",
                             "title":  "Portable media scanned before use",
                             "hint":  "Goes beyond SP.10.05 to any portable media the provider\u0027s people use in or connect to the solution, such as USB drives or discs. Each item is checked and free of known malware before use.",
                             "promptQuestions":  ["Where do your engineers scan media before connecting it on site?", "What happens if there is no scanning station at the site?", "Walk me through what an engineer did with their media on a recent visit."],
                             "rationale":  "Removable media and visiting laptops are a well-known route for malware into isolated control networks. A scan before connection catches known threats at the point of entry.",
                             "evidencePrompt":  "Ask for the media scanning procedure, scanning station or kiosk logs, and records showing media and laptops were checked before connection on recent site visits.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.11.01-BR",
                             "code":  "SP.11.01 BR",
                             "elementId":  "SP11",
                             "kind":  "BR",
                             "theme":  "COMP",
                             "title":  "Patch evaluation and approval described",
                             "hint":  "A document for the owner explaining how the provider evaluates and approves security patches for the software in the solution that it is responsible for. Firmware upgrades count as patches.",
                             "promptQuestions":  ["How do you decide whether a new patch applies to this solution?", "How does your testing differ for operating system, control system and third-party patches?", "Show me the document on this that you gave an owner."],
                             "rationale":  "The owner can only rely on the provider\u0027s patch advice if it can see how that advice is reached, for control system, operating system and third-party software alike.",
                             "rationaleOwnerOperator":  "The organisation can only rely on its engineering team\u0027s patch advice if it can see how that advice is reached, for control system, operating system and third-party software alike.",
                             "evidencePrompt":  "This is a deliverable. Ask for the document describing the patch qualification process, and check that it covers control system, operating system and third-party software and how it builds on the product supplier\u0027s own patch guidance.",
                             "deliverableDoc":  true,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.11.01-RE1",
                             "code":  "SP.11.01 RE(1)",
                             "elementId":  "SP11",
                             "kind":  "RE",
                             "parentId":  "SP.11.01-BR",
                             "theme":  "COMP",
                             "title":  "Patch process reviewed as risks change",
                             "hint":  "Builds on SP.11.01. When security risks change, for example when a vulnerability starts being exploited, the provider reviews how it evaluates and approves patches.",
                             "promptQuestions":  ["What would make you change how you qualify patches?", "When did you last speed up approval because a flaw was being exploited?", "What changed in your process after the last review?"],
                             "rationale":  "A patch process built for routine releases may be too slow when a flaw is under active attack. Regular review keeps the response in step with the risk the owner faces.",
                             "rationaleOwnerOperator":  "A patch process built for routine releases may be too slow when a flaw is under active attack. Regular review keeps the response in step with the risk the organisation faces.",
                             "evidencePrompt":  "Ask for records of reviews of the patch evaluation process, what prompted each one and what changed as a result, and any link to incident handling where urgent patches were fast-tracked.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.11.02-BR",
                             "code":  "SP.11.02 BR",
                             "elementId":  "SP11",
                             "kind":  "BR",
                             "theme":  "COMP",
                             "title":  "Patch status information for the owner",
                             "hint":  "Within a time the owner accepts after release, the provider documents each security patch for the owner: whether it applies to components it is responsible for, its approval state, any restart warning, reasons for rejection, and a plan for applicable patches not approved.",
                             "promptQuestions":  ["How soon after a vendor release does the owner hear from you about a patch?", "How do you warn the owner that a patch will need a restart?", "Show me a recent patch status report you issued."],
                             "rationale":  "Patch decisions sit with the owner, who needs a clear and timely view of what is approved, what is not and why, and what a patch will do to a running system before scheduling it.",
                             "rationaleOwnerOperator":  "Whoever makes patch decisions needs a clear and timely view of what is approved, what is not and why, and what a patch will do to a running system before scheduling it.",
                             "evidencePrompt":  "This is a deliverable. Ask for the patch status documentation for the automation solution, and check a recent issue for applicability, approval or lifecycle state, restart warnings, reasons for rejection and remediation plans, and that it was issued within the agreed time.",
                             "deliverableDoc":  true,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.11.02-RE1",
                             "code":  "SP.11.02 RE(1)",
                             "elementId":  "SP11",
                             "kind":  "RE",
                             "parentId":  "SP.11.02-BR",
                             "theme":  "COMP",
                             "title":  "Approved patch list in electronic form",
                             "hint":  "Adds an electronic patch list to SP.11.02, in a format the industrial and security communities commonly use. It shows the approved security patches and the software versions they apply to, and is available within an agreed time of release.",
                             "promptQuestions":  ["In what format do owners receive your approved patch list?", "Can an owner\u0027s patching tools read that list directly?", "Show me the current list for a system you support."],
                             "rationale":  "An electronic list lets the owner, or its tools, work out which patches to fetch without reading reports by hand, which matters on larger estates with many components.",
                             "rationaleOwnerOperator":  "An electronic list lets the team, or its tools, work out which patches to fetch without reading reports by hand, which matters on larger estates with many components.",
                             "evidencePrompt":  "Ask for the interface or feed used and who hosts it (supplier, provider or a named third party), and a sample of the list showing approved patches with software versions. Check it was issued within the agreed period.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.11.02-RE2",
                             "code":  "SP.11.02 RE(2)",
                             "elementId":  "SP11",
                             "kind":  "RE",
                             "parentId":  "SP.11.02-BR",
                             "theme":  "COMP",
                             "title":  "Mitigation where the owner declines a patch",
                             "hint":  "Extends SP.11.02. When the owner turns down a patch the provider has approved, say over operational impact, the provider can recommend a mitigation plan on request and carry it out once the owner approves it.",
                             "promptQuestions":  ["What do you offer an owner who declines a patch you have approved?", "Who approves the mitigation plan before you put it in place?", "Walk me through a recent case where a patch was declined."],
                             "rationale":  "Declining a patch leaves the weakness open. Compensating measures agreed with the owner reduce that exposure.",
                             "rationaleOwnerOperator":  "Declining a patch leaves the weakness open. Compensating measures put in place instead reduce that exposure.",
                             "evidencePrompt":  "Ask for examples of mitigation plans for declined patches, the owner\u0027s approval of each, and evidence the agreed measures were put in place.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.11.03-BR",
                             "code":  "SP.11.03 BR",
                             "elementId":  "SP11",
                             "kind":  "BR",
                             "theme":  "COMP",
                             "title":  "Controlled sourcing and redistribution of patches",
                             "hint":  "The provider\u0027s patch handling allows the owner to get patches straight from the manufacturer. The provider passes patches on itself only with the owner\u0027s approval and where the manufacturer permits it.",
                             "promptQuestions":  ["Where do owners get patches for the solution you support?", "When you pass patches on yourself, how do you confirm the manufacturer allows it?", "Show me the owner\u0027s approval for a patch you redistributed."],
                             "rationale":  "Patches from an unofficial channel may be fake or tampered with. A known source and an agreed delivery route cut that risk and keep within licence terms.",
                             "evidencePrompt":  "Ask for the patch delivery policy, owner approvals for any redistribution, manufacturer licence terms permitting it, and the agreed delivery method (for example secure transfer or physical media).",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.11.04-BR",
                             "code":  "SP.11.04 BR",
                             "elementId":  "SP11",
                             "kind":  "BR",
                             "theme":  "COMP",
                             "title":  "Patch installation instructions",
                             "hint":  "Written instructions handed to the owner on installing patches by hand from portable media and through a patch management server, and on getting patch status reports.",
                             "promptQuestions":  ["How would the owner install a patch without your engineers on site?", "How does the owner find out which patches are installed on each component?", "Show me the patching instructions you supplied on a recent project."],
                             "rationale":  "The owner may need to patch without the provider on site. Clear instructions for each method reduce mistakes and let the owner check which patches have been installed.",
                             "rationaleOwnerOperator":  "Patching may need to be done by staff other than the engineers who know the system best. Clear instructions for each method reduce mistakes and make it possible to check which patches have been installed.",
                             "evidencePrompt":  "This is a deliverable. Ask for the patching instructions, which should cover manual installation from portable media, use of the patch management server and how to obtain patch status reports.",
                             "deliverableDoc":  true,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.11.05-BR",
                             "code":  "SP.11.05 BR",
                             "elementId":  "SP11",
                             "kind":  "BR",
                             "theme":  "COMP",
                             "title":  "Owner approval before each patch",
                             "hint":  "Before installing any security patch, the provider has a way to get the owner\u0027s approval for that specific patch, one patch at a time.",
                             "promptQuestions":  ["How do you get the owner\u0027s approval before installing a patch?", "What happens if an urgent patch is needed out of hours?", "Show me the approval record for a patch you installed recently."],
                             "rationale":  "Patching can restart devices or change behaviour on a running system. The owner carries that operational risk, so the owner decides whether each patch goes in.",
                             "rationaleOwnerOperator":  "Patching can restart devices or change behaviour on a running system. Those accountable for operations carry that risk, so they decide whether each patch goes in.",
                             "evidencePrompt":  "Ask for the policy requiring owner approval per patch, and approval records (change requests, permits or sign-offs) matched to recent patch installations.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.11.06-BR",
                             "code":  "SP.11.06 BR",
                             "elementId":  "SP11",
                             "kind":  "BR",
                             "theme":  "COMP",
                             "title":  "Patches installed at the owner\u0027s chosen time",
                             "hint":  "If the owner asks the provider to install security patches, firmware upgrades included, the provider does the installation at the time the owner specifies.",
                             "promptQuestions":  ["How is the installation time agreed when an owner asks you to patch?", "What do you do if the agreed window turns out too short?", "Show me a work order with the requested and actual installation times."],
                             "rationale":  "A patch that needs a reboot can upset the process if applied at the wrong moment. Letting the owner set the timing keeps patching in line with production and outage plans.",
                             "rationaleOwnerOperator":  "A patch that needs a reboot can upset the process if applied at the wrong moment. Leaving the timing to those who run the system keeps patching in line with operating and outage plans.",
                             "evidencePrompt":  "Ask for work orders or change records showing the requested installation time and the actual time, with any outage or permit-to-work references.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.11.06-RE1",
                             "code":  "SP.11.06 RE(1)",
                             "elementId":  "SP11",
                             "kind":  "RE",
                             "parentId":  "SP.11.06-BR",
                             "theme":  "COMP",
                             "title":  "Hardening kept after patching",
                             "hint":  "Adds a check to SP.11.06. After a patch is installed, the provider can confirm the solution\u0027s hardening is still at the level it was before, for example that disabled services have stayed off.",
                             "promptQuestions":  ["How do you check hardening settings after a patch goes in?", "What have you found switched back on after a patch?", "Show me a post-patch check from a recent job."],
                             "rationale":  "Updates sometimes reverse security settings without warning. Without a check afterwards, the owner can end up less protected after patching than before it.",
                             "rationaleOwnerOperator":  "Updates sometimes reverse security settings without warning. Without a check afterwards, the system can end up less protected after patching than before it.",
                             "evidencePrompt":  "Ask for post-patch hardening checks (checklists, baseline comparisons or scan results) and records of settings restored after recent patches.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.11.06-RE2",
                             "code":  "SP.11.06 RE(2)",
                             "elementId":  "SP11",
                             "kind":  "RE",
                             "parentId":  "SP.11.06-BR",
                             "theme":  "COMP",
                             "title":  "Network updates checked as genuine and intact",
                             "hint":  "Goes beyond SP.11.06 for devices that take software or firmware updates over the network: the update process checks that each image is genuine and has not been altered.",
                             "promptQuestions":  ["How does your update process confirm that firmware is genuine before it loads?", "What happens when a device cannot verify an image?", "Walk me through the last network firmware update you did."],
                             "rationale":  "A tampered image loaded into a controller is an attack in itself, and a corrupted one can do as much harm. Checking origin and integrity guards against both.",
                             "evidencePrompt":  "Ask for a description of the update mechanism, the use of signed images or hash checks, who is authorised to push updates, and how images are protected in transit and at rest.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.11.06-RE3",
                             "code":  "SP.11.06 RE(3)",
                             "elementId":  "SP11",
                             "kind":  "RE",
                             "parentId":  "SP.11.06-BR",
                             "theme":  "COMP",
                             "title":  "Patch installation status tracked",
                             "hint":  "Extends SP.11.06. The provider can work out which applicable security patches are and are not installed across the parts of the solution it is responsible for.",
                             "promptQuestions":  ["How do you find out which approved patches are missing on a system?", "How current is that view on a typical site?", "Show me the patch status for one system you look after."],
                             "rationale":  "Approved patches are of little use if nobody knows which ones are missing. A current view of installation status shows where exposure remains.",
                             "evidencePrompt":  "Ask for patch compliance reports or tool output for the automation solution, and spot check a few components against the report.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.12.01-BR",
                             "code":  "SP.12.01 BR",
                             "elementId":  "SP12",
                             "kind":  "BR",
                             "theme":  "AVAIL",
                             "title":  "Recommended backup procedures",
                             "hint":  "A document for the owner with recommended backup procedures: how to take full and, where relevant, partial backups, what data to include from operating system files to controller and field settings, offsite storage advice, and avoiding changes during a backup.",
                             "promptQuestions":  ["What does a complete backup of this solution include?", "How do you capture controller and field instrument settings in a backup?", "What stops someone changing the system while a backup is running?"],
                             "rationale":  "A backup that misses controller settings, keys or field parameters may not get the system running again. The owner needs to know what a complete backup holds and how to keep it safe.",
                             "rationaleOwnerOperator":  "A backup that misses controller settings, keys or field parameters may not get the system running again. The organisation needs to know what a complete backup holds and how to keep it safe.",
                             "evidencePrompt":  "This is a deliverable. Ask for the backup procedures for the automation solution, and check the backup method, the data covered (from operating system files and keys through applications, databases and logs to network, controller and field instrument settings), the advice on offsite storage and the rule on changes during a backup.",
                             "deliverableDoc":  true,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.12.02-BR",
                             "code":  "SP.12.02 BR",
                             "elementId":  "SP12",
                             "kind":  "BR",
                             "theme":  "AVAIL",
                             "title":  "Restore instructions",
                             "hint":  "Written instructions handed to the owner for restoring the solution, or individual components of it, from backup to normal operation.",
                             "promptQuestions":  ["How would the owner restore a single failed workstation using your instructions?", "What do your instructions say if the system has changed since the backup?", "When were the restore instructions last used for real?"],
                             "rationale":  "Restores are often done under pressure after a failure or incident. Clear instructions, covering awkward cases too, cut downtime and warn where a restore may be incomplete.",
                             "evidencePrompt":  "This is a deliverable. Ask for the restore instructions for the full system and for single components, and check that they deal with abnormal cases, such as an architecture that has changed since the backup, and apply to simulators as well as live systems.",
                             "deliverableDoc":  true,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.12.03-BR",
                             "code":  "SP.12.03 BR",
                             "elementId":  "SP12",
                             "kind":  "BR",
                             "theme":  "AVAIL",
                             "title":  "Handling of portable backup media",
                             "hint":  "The provider gives the owner documentation on how to control portable backup media and manage it securely.",
                             "promptQuestions":  ["How is portable backup media stored and moved on the sites you support?", "Who can get at backup media, and how is that recorded?", "How does your guidance fit with the owner\u0027s own media policy?"],
                             "rationale":  "Backup media holds a full copy of the system, often with credentials and configuration. Lost or tampered media can block recovery or hand an attacker what they need.",
                             "evidencePrompt":  "This is a deliverable. Ask for the procedure for handling backup media, including how media is labelled, stored, moved, accessed and destroyed, and how this fits the owner\u0027s policies.",
                             "deliverableDoc":  true,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.12.04-BR",
                             "code":  "SP.12.04 BR",
                             "elementId":  "SP12",
                             "kind":  "BR",
                             "theme":  "AVAIL",
                             "title":  "Checking a backup succeeded",
                             "hint":  "Documentation for the owner on how to check that a system backup has succeeded.",
                             "promptQuestions":  ["How does the owner tell a good backup from one that only reports success?", "What checks do your instructions ask the owner to run?", "Show me the verification guidance you supplied on a recent project."],
                             "rationale":  "A backup job can report success yet leave a copy that will not restore. A defined check gives the owner confidence before the copy is ever needed.",
                             "rationaleOwnerOperator":  "A backup job can report success yet leave a copy that will not restore. A defined check gives the organisation confidence before the copy is ever needed.",
                             "evidencePrompt":  "This is a deliverable. Ask for the backup verification instructions and for records of recent checks, with what they test, such as completion logs, checksums or trial restores.",
                             "deliverableDoc":  true,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.12.05-BR",
                             "code":  "SP.12.05 BR",
                             "elementId":  "SP12",
                             "kind":  "BR",
                             "theme":  "AVAIL",
                             "title":  "Full backup and restore demonstrated",
                             "hint":  "The provider can demonstrate to the owner that a complete backup of the solution can be taken, and that a fully working solution can be restored from it.",
                             "promptQuestions":  ["When did you last restore a full system from backup to prove it works?", "How do you handle databases during that test?", "What did your last restore demonstration show up that needed fixing?"],
                             "rationale":  "Only a successful restore proves the backup arrangement works. Showing it before an emergency exposes gaps while there is still time to fix them.",
                             "evidencePrompt":  "Ask for records of a backup and restore demonstration or test, its scope (full or partial) and result, and steps taken for databases, such as suspending automatic rollback during the backup.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.12.06-BR",
                             "code":  "SP.12.06 BR",
                             "elementId":  "SP12",
                             "kind":  "BR",
                             "theme":  "AVAIL",
                             "title":  "Backups follow the owner\u0027s schedule",
                             "hint":  "Backups of the solution can be run by the provider in line with the owner\u0027s backup schedule and the owner\u0027s data restore and disaster recovery objectives.",
                             "promptQuestions":  ["What backup schedule have you agreed with the owner for this system?", "How do the owner\u0027s recovery objectives shape how often you back up?", "Show me backup logs that match that schedule."],
                             "rationale":  "How often to back up depends on how much data and configuration the owner can afford to lose. Working to the owner\u0027s schedule ties the provider\u0027s work to that business decision.",
                             "rationaleOwnerOperator":  "How often to back up depends on how much data and configuration the organisation can afford to lose. Working to a schedule set on that basis ties the engineering work to that business decision.",
                             "evidencePrompt":  "Ask for the owner\u0027s backup schedule and recovery objectives, and backup logs showing the provider has kept to them.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.12.07-BR",
                             "code":  "SP.12.07 BR",
                             "elementId":  "SP12",
                             "kind":  "BR",
                             "theme":  "AVAIL",
                             "title":  "Operation continues during backup",
                             "hint":  "The provider can demonstrate that the solution keeps running normally, control included, while a backup is being taken.",
                             "promptQuestions":  ["How do you show an owner that backups do not upset control?", "Which parts of the system slow down during a backup?", "Show me results from a backup taken while the system was in normal operation."],
                             "rationale":  "If backups slow or interrupt control, staff will avoid running them. Showing they are safe to take while the system is live keeps backups happening on time.",
                             "evidencePrompt":  "Ask for test or commissioning records showing backups taken during operation, with performance or alarm data showing no effect on control.",
                             "deliverableDoc":  false,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.12.08-BR",
                             "code":  "SP.12.08 BR",
                             "elementId":  "SP12",
                             "kind":  "BR",
                             "theme":  "EVENT",
                             "title":  "Audit logging of backup and restore",
                             "hint":  "Documentation for the owner on how to generate and keep audit logs covering all backup and restore activity.",
                             "promptQuestions":  ["Where are backup and restore actions logged on the systems you deliver?", "How long are those logs kept, and who decides?", "Show me log entries from a recent backup."],
                             "rationale":  "Logs of when backups and restores ran, who ran them and with what result give the owner evidence of good practice and a trail to follow if something goes wrong.",
                             "rationaleOwnerOperator":  "Logs of when backups and restores ran, who ran them and with what result give the organisation evidence of good practice and a trail to follow if something goes wrong.",
                             "evidencePrompt":  "This is a deliverable. Ask for the documentation on configuring and maintaining audit logs of backup and restore, and for sample log entries showing the time, the person and the outcome.",
                             "deliverableDoc":  true,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
                         },
                         {
                             "id":  "SP.12.09-BR",
                             "code":  "SP.12.09 BR",
                             "elementId":  "SP12",
                             "kind":  "BR",
                             "theme":  "AVAIL",
                             "title":  "Disaster recovery plan",
                             "hint":  "The provider can write a recommended disaster recovery plan for the owner. It covers disaster scenarios and their effect on the solution, step-by-step restore and reintegration of failed components, and the minimum architecture needed to rebuild the whole solution.",
                             "promptQuestions":  ["Which disaster scenarios does your recovery plan cover for this system?", "What is the smallest setup you need to rebuild the whole system?", "When was the plan last walked through with the owner?"],
                             "rationale":  "After a major cyber incident or site loss, the owner needs a worked-out route back to operation that does not depend on equipment that may itself have been lost.",
                             "rationaleOwnerOperator":  "After a major cyber incident or site loss, the organisation needs a worked-out route back to operation that does not depend on equipment that may itself have been lost.",
                             "evidencePrompt":  "This is a deliverable. Ask for the disaster recovery plan for the automation solution, and check that it covers scenarios including cyber attack, the recovery steps, the minimum architecture for a full rebuild and where restore tools such as a test bench or offline engineering tools are kept.",
                             "deliverableDoc":  true,
                             "verbatimText":  "",
                             "otLens":  {
                                            "framing":  "",
                                            "gotchas":  ""
                                        },
                             "allowNA":  true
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
                          "enabled":  true,
                          "_note":  "On. Each target can set a default target ML and each requirement can set its own, usually set from the contract. When off, the report shows the achieved-ML profile only.",
                          "targetScale":  [
                                              "ML1",
                                              "ML2",
                                              "ML3",
                                              "ML4"
                                          ]
                      },
    "_contentNote":  "123 requirements (72 base requirements, 51 enhancements) across 12 functional areas, ids from the standard. Content is paraphrased from the licensed standard in our own words; verbatimText is empty by design. \u0027kind\u0027 (BR/RE), \u0027parentId\u0027 (an enhancement\u0027s base requirement) and \u0027deliverableDoc\u0027 (a document is delivered to the asset owner) are carried for the views; the scorer ignores them. Themes reuse the eight 62443-2-1:2024 themes.",
    "_scopingNote":  "elementScoping: a whole functional area can be set out of scope per target (target.elementScope). Its rows then score as N/A, and their answers are kept.",
    "seriesContext":  "ISA/IEC 62443 is a series of standards divided according to who is responsible for what. This part, 62443-2-4, covers the service provider who integrates or maintains an automation solution for an asset owner. Its companions are 62443-2-1, which covers the asset owner\u0027s own security programme, and 62443-4-1, which covers the product supplier\u0027s development process."
};
