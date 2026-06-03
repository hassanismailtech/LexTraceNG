import { Procedure, QuizQuestion } from "./types";

export const proceduresData: Record<string, Procedure> = {
  criminal: {
    id: "criminal",
    title: "Criminal Procedure",
    description: "The step-by-step judicial process followed in Nigerian courts when a person is accused of committing an offense, governed mainly by the Administration of Criminal Justice Act (ACJA) and state laws.",
    applicableLaw: "Administration of Criminal Justice Act (ACJA) 2015 / State Criminal Procedure Laws",
    stages: [
      {
        id: "arrest",
        title: "Arrest",
        titleTranslations: {
          English: "Arrest & Detention",
          Pidgin: "Arrest & Detention",
          Yoruba: "Atimọ́le & Imúnni",
          Igbo: "Njide na Nkpọrọ",
          Hausa: "Kama da Tsarewa"
        },
        iconName: "ShieldAlert",
        timeline: "Statutory 24 to 48 Hours max detention before court appearance",
        constitutionalRights: "Section 35 & 36, 1999 Constitution: Right to remain silent, right to consult a lawyer immediately before making a statement.",
        summary: {
          English: "Initial deprivation of liberty by security agencies like the Police or EFCC upon suspicion of a crime.",
          Pidgin: "When Police or other security force hold you because dem suspect say you commit crime.",
          Yoruba: "Gbigba ominira lowo eniyan latowo awon agbofinro nitori ifura si ise aburu kan.",
          Igbo: "Gọọmenti ma ọ bụ ndị uwe ojii ijide gị n'ihi enyo na i nwere ihe ọjọọ i mere.",
          Hausa: "Katse muku hutu da yanci ta hanyar jami'an tsaro saboda zargin aikata laifi."
        },
        fullExplanation: {
          English: "An arrest marks the beginning of the criminal justice track. By Nigerian law, an arrested suspect must be informed immediately of the reason for their arrest. You have the right to remain silent until you speak to a lawyer of your choice. Any statement made must be voluntary, and physical abuse or torture to obtain confessions is strictly illegal under the Anti-Torture Act.",
          Pidgin: "Na here the case start. In Nigeria, once dem arrest you, dem must tell you wetin you do immediately. You get right to keep calm and no say anything until your lawyer show. Police no get right to beat you or torture you to force you write statement.",
          Yoruba: "Igbese yii ni ibere ejo odaran. Gẹgẹ bi ofin orile-ede Naijiria, won gbodo sọ idi ti won fi mu yin fun yin lesekese. O ni eto lati dake titi ti o ba fi gba agbejoro ti o yan. Ofin de lilu tabi didunkooko lati gba alaye lowo yin.",
          Igbo: "Nke a bụ mmalite ikpe mpụ. Ofin Nigeria kwuru na ha manyere gị ịgwa gị ihe kpatara e jiri jide gị. I nwere ikike ịgbachi nkịtị ruo mgbe onye ọka iwu gị ruru. Ndị uwe ojii enweghị ikike ịkụ gị ihe.",
          Hausa: "Wannan shine matakin farko. A tsarin dokokin Najeriya, jami'an tsaro na da alhakin gaya muku dalilin kama ku nan take. Kuna da yancin yin shiru har sai kun sami lauya. An haramta azabtarwa ko tursasawa don karbar jawabi."
        },
        keySteps: [
          "Ask for the identity of the officer and demand the reason/warrant of arrest.",
          "Insist on calling a relative, friend, or legal counsel before signing any register or document.",
          "Refuse to write a statement in the absence of a legal practitioner or trusted representative.",
          "Check that all items taken from you are carefully itemized on the station's inventory list."
        ],
        commonPitfalls: [
          "Signing an already-written statement or writing under duress/torture.",
          "Offering bribes which can lead to compounding problems or double charges.",
          "Disputing violently with armed police officers, which may escalate to physical danger."
        ]
      },
      {
        id: "investigation",
        title: "Investigation",
        titleTranslations: {
          English: "Police Investigation",
          Pidgin: "Police Investigation",
          Yoruba: "Iwadii Agbofinro",
          Igbo: "Nchọpụta Ndị Uwe Ojii",
          Hausa: "Binciken Jami'an Tsaro"
        },
        iconName: "Search",
        timeline: "Usually days to months, depending on complex offenses",
        constitutionalRights: "Section 35(4): Bail is officially free at the police station (Administrative Bail). No suspect should be detained beyond 48 hours without court backing.",
        summary: {
          English: "Gathering of evidence, taking Statements under caution, conducting searches, and deciding on bail at the station.",
          Pidgin: "Police work to find evidence, write statement, and search place. Dem fit sign police bail for you logic.",
          Yoruba: "Ikojọpọ awọn ẹri, gbigba oro enu labẹ ofin, ati ṣíṣe ayẹwo lati mọ boya lati yonda eniyan lori beeli.",
          Igbo: "Nchọpụta ihe akaebe, idegharị okwu gị, na ikpebi maka mgbapụta nwa oge na station.",
          Hausa: "Tattara bayanan sirri da hujjoji, gudanar da bincike, da duba yiwuwar bayar da belin jami'an tsaro."
        },
        fullExplanation: {
          English: "During this stage, security officers compile the case file. They may search your premises (insist on seeing a signed Search Warrant). If the offense is bailable (most offenses except extreme capital offenses like murder), you are entitled to Administrative Bail. Remember, police bail is officially free in Nigeria. If they refuse to release you or charge you within 48 hours, they are violating your human rights.",
          Pidgin: "Na here police dey search context, pack files and look whether dem go carry case go court. You fit pick Administrative Bail for police station, and bail here na free o! If dem keep you pass pass 48 hours, dat one na illegal detention.",
          Yoruba: "Nibi ni awon olopa yoo ti se ayewo ati iwadi to peye. Ti ofin ba gba, won gbodo fun yin ni beeli (Bail). Beeli olopa je ofe ni ile Naijiria. Won kò gbọdọ tì yin mọ́le ju wakati meji-din-logoji (48 hours) lai mu yin lo si ago ejo.",
          Igbo: "Ndị uwe ojii na-achọ ihe akaebe n'oge a. Ọ bụrụ na mpụ ahụ abụghị nke mmadụ gburu mmadụ, i nwere ikike ịnweta mgbapụta ebe ahụ na station. Cheta na mgbapụta uwe ojii bụ n'efu n'obodo anyị.",
          Hausa: "A wannan lokacin ne jami'ai ke tattara fayil din zargi. Idan har laifin ba kisa bane, kana da damar samun belin ofishin yan sanda na wucin gadi wanda kuma na kyauta ne."
        },
        keySteps: [
          "Verify the search warrant before letting officers ransack your premises.",
          "Apply for Administrative/Police Bail through a relative or counsel if detention crosses 24 hours.",
          "Insist that your statement is recorded in your preferred local language if you cannot write in English."
        ],
        commonPitfalls: [
          "Paying money for police bail under a corrupt system (bail is legally free).",
          "Permitting search of mobile devices without a specific warrant targeting that device's contents."
        ]
      },
      {
        id: "charge",
        title: "The Charge",
        titleTranslations: {
          English: "Filing of Charges",
          Pidgin: "Filing of Charges",
          Yoruba: "Fifihan Ẹsun Ofin",
          Igbo: "Ịgụpụta Ebubo Ofin",
          Hausa: "Gabatar da Tushen Zargi"
        },
        iconName: "FileText",
        timeline: "Within 24 to 48 hours of arrest, or via court remand orders",
        constitutionalRights: "Section 36(6)(a): Entitled to be informed promptly in detail of the nature of the charge in a language you understand.",
        summary: {
          English: "Formulating formal criminal allegations in written drafts by police prosecutors or the Ministry of Justice (DPP).",
          Pidgin: "When dem draw writing to court to explain which law dem talk say you break.",
          Yoruba: "Isọdọkan ati kíkọ awọn ẹsun pato kalẹ latẹnu agbejoro lati gbe lọ si ile ejo.",
          Igbo: "Oge ndị uwe ojii ma ọ bụ Ministry of Justice dechara mpụ ha na-ebo gị ma bunye ya n'ụlọ ikpe.",
          Hausa: "Tsara takardar tuhuma a hukumance daga bangaren masu gabatar da kara ko ma'aikatar sharia don kaiwa gaban alkali."
        },
        fullExplanation: {
          English: "The prosecution drafts a 'Charge Sheet' (at Magistrate Court) or an 'Information' (at the High Court). This document contains the name of the accused, the date and place of the offense, and the specific section of the Penal Code or Criminal Code violated. A copy of this charge must be provided to you so that your legal team can prepare an adequate defense.",
          Pidgin: "Lawyer for government (DPP) or police go write the charge details. High Court na Information paper, Magistrate court na Charge Sheet. Dem must give you your own copy so that you and your legal rep go read wetin dem dey accuse you of.",
          Yoruba: "Wọn yoo kọ iwe ẹsun (Charge Sheet) ni ago ejo kekere tabi iwe alaye (Information) ni kootu giga. Iwe yii yoo sọ orukọ rẹ, ọjọ ati ibi ti nkan ti ṣẹlẹ, ati abala ofin ti o tàfàṣẹ̀ sí. O lẹtọọ lati gba ẹda iwe yii fun igbaradi kootu.",
          Igbo: "Ha ga-ede akwụkwọ sị na ọ bụ 'Charge Sheet' na Magistrate ma ọ bụ 'Information' na High Court. A ga-enye gị nke gị ka gị na onye ọka iwu gị mara otú e si agbachitere onwe gị.",
          Hausa: "Ana rubuta takarda ta musamman (Charge Sheet a kotun majistare, ko Information a babbar kotu) dauke da bayanai da kuma sassan dokar da aka keta. Dole a ba ku kwafi."
        },
        keySteps: [
          "Demand a physical copy of the Charge Sheet immediately to study with your legal counsel.",
          "Verify the jurisdiction—ensure the court listed is empowered to try the alleged offense."
        ],
        commonPitfalls: [
          "Accepting to plead at a court that lacks jurisdiction (e.g. magistrate remand under 'holding charge' with no trial rights)."
        ]
      },
      {
        id: "arraignment",
        title: "Arraignment",
        titleTranslations: {
          English: "Court Arraignment",
          Pidgin: "Court Arraignment",
          Yoruba: "Isun-kootu akọkọ (Plea)",
          Igbo: "Ịgụ Ebubo n'Ụlọ Ikpe",
          Hausa: "Zaman Kotu na Farko"
        },
        iconName: "UserCheck",
        timeline: "On the first formal day of appearance in court",
        constitutionalRights: "Section 36(5): Presumed innocent until proven guilty in court. Right to an interpreter if you don't speak English.",
        summary: {
          English: "Bringing the accused to the dock, reading the charge out loud, and taking their official plea (Guilty or Not Guilty).",
          Pidgin: "When dem stand you for court dock, read charges on loud speaker, make you tell Judge whether you do am or you no do am.",
          Yoruba: "Gbigbe olujije lo si ibi iduro kootu, kika esun si leti, ati gbigba oro re boya o jebi tabi ko jebi.",
          Igbo: "Oge e boro gị ebubo n'ihu ọha, gụọ ya ka ọ pụta ìhè, ka ị kwuo ma ị lụrụ ọgụ ahụ ka ị nọghị.",
          Hausa: "Matakin da ake kawo wanda ake zargi gaban alkali, a karanta masa laifin, sannan a saurare shi idan ya amsa laifin ko bai amsa ba."
        },
        fullExplanation: {
          English: "Arraignment is the formal commencement of the trial. The charges are read to the accused in open court, and the accused must personally plead 'Guilty' or 'Not Guilty'. In Nigeria, if the accused does not understand English, the court is constitutionally bound to provide an interpreter. Immediately after entering a 'Not Guilty' plea, your lawyer will make an application for Court Bail to ensure you wait for trial at home.",
          Pidgin: "Arraignment na correct protocol. Dem go call you inside dock, read the laws. You must respond yourself—no let your lawyer talk for you here! If you say 'Not Guilty', your lawyer go immediately beg judge for Court Bail.",
          Yoruba: "Ibara ejo bẹrẹ pẹlu pipe ejo. Wọn yoo ka ẹsun si o leti ni gbangba, iwọ paapaa lo gbodo fesi mọ́nu boya o 'Jẹbi' tabi 'Kò jẹbi'. Leyin to ba sọ pe o 'Kò jẹbi', agbejoro rẹ yoo bere fun beeli ile ejo lọgan.",
          Igbo: "Ịgụ ebubo bụ mmalite kpamkpam. Ị ga-aza 'Guilty' ma ọ bụ 'Not Guilty' n'onwe gị. Ọ bụrụ na ị chọọ mgbapụta, ọka iwu gị ga-etinye akwụkwọ ozugbo n'ihu ọka ikpe.",
          Hausa: "Wannan shine matakin shiga kotu na gaske. Dole a karanta muku laifin, kuma ku da kanku zaku amsa (Ina da laifi ko Bani da laifi). Bayan kun ce baku da laifi, lauyanku zai nemi belin kotu."
        },
        keySteps: [
          "State clearly if you do not understand English so that the judge appoints an interpreter.",
          "Listen carefully to the charges; raise objections through your counsel if the name or facts are wrong.",
          "Prepare your court bail sureties beforehand—reliable people with valid IDs and utility utility utility bills."
        ],
        commonPitfalls: [
          "Pleading 'Guilty' because of intimidation or false promises of an easy sentence by prosecutors.",
          "Not organizing critical bail documentation beforehand, which leads to immediate remand in correctional facilities."
        ]
      },
      {
        id: "trial",
        title: "The Trial",
        titleTranslations: {
          English: "Court Trial",
          Pidgin: "Court Trial & Argument",
          Yoruba: "Ìgbẹ́jọ́ Ejo ninu Kootu",
          Igbo: "Ikpe Ikpe n'Ụlọ Ikpe",
          Hausa: "Gudanar da Shari'a"
        },
        iconName: "Gavel",
        timeline: "Could range from 6 months to 3 years depending on delays",
        constitutionalRights: "Section 36: Right to a speedy and public trial. Right to cross-examine prosecution witnesses.",
        summary: {
          English: "The full presentation of evidence: prosecution calls witnesses, defense cross-examines, then defense opens its case.",
          Pidgin: "The big fight inside court! Government bring witnesses, defense shake dem with questions, then present their own proof.",
          Yoruba: "Iṣafihan gbogbo awọn ẹri gidi: agbofinro yoo pe awọn ẹlẹri, agbegbẹ rẹ yoo beere ibeere, lẹhinna ẹlẹri tirẹ naa yoo sọrọ.",
          Igbo: "Oge a na-enyocha akaebe niile. Ndị gọọmentị ga-akpọ ndị akaebe, ndị gị ga-ajụ ha ajụjụ, tupu gị eweta nke gị.",
          Hausa: "Lokacin kare kai da bayyana hujjoji inda masu gabatar da kara da lauyoyi ke bincikar shaidu tare da gabatar da takardu."
        },
        fullExplanation: {
          English: "During a trial, the prosecution has the burden of proving that the accused committed the crime 'beyond reasonable doubt'. They call witnesses who testify under oath. Your defense team cross-examines these witnesses to point out loopholes. Once the prosecution finishes, the defense can make a 'No Case Submission' or present its own case with defense witnesses.",
          Pidgin: "Na here argument proper dey happen. Government must prove say you do wetin dem say you do with concrete facts (beyond reasonable doubt). Your lawyer go try tear their stories down during cross-examination.",
          Yoruba: "Ilana idanwo ejo n gba akoko. Agbofinro gbodo fidi ẹsun rẹ mulẹ lai si iyemeji kankan. Awọn agbejoro yoo beere ibeere lile lọwọ awọn ẹlẹri wọn. Ti ẹsun ba fẹsẹmulẹ, agbejoro rẹ yoo bẹrẹ si gbe ẹri tiyin jade tabi beere pe ki ile kootu sọ wipe ejo kò fẹsẹmúle (No Case Submission).",
          Igbo: "Ojije a bụ nke a ga-eji gosi na i nwere ihe ọjọọ i mere n'enweghị mgbagha ọ bụla. Ha ga-ajụ ndị akaebe ajụjụ siri ike ka ha wepụta eziokwu sitere n'akwụkwọ ikpe.",
          Hausa: "Matakin shari'a inda hujjoji ke bayyana fili. Masu shigar da kara dole su tabbatar da laifi ba tare da kokanto ba. Lauyan ku zai sake yiwa shaidun wasu tambayoyi na musamman."
        },
        keySteps: [
          "Follow up closely with your defense lawyer on trial dates so that you show up on time.",
          "Keep notes of any lies or fabrications mentioned by prosecution witnesses to tell your counsel.",
          "Discuss potential defense witnesses (alibis, character witnesses) early."
        ],
        commonPitfalls: [
          "Showing up late to court or failing to appear, which cancels your bail and issues a 'Bench Warrant' for arrest.",
          "Making sudden comments or outbursts from the dock without the judge's permission."
        ]
      },
      {
        id: "judgment",
        title: "Judgment",
        titleTranslations: {
          English: "Judgment & Sentencing",
          Pidgin: "Judgment & Verdict",
          Yoruba: "Ìpinnu kootu (Idájọ́)",
          Igbo: "Ịtụ na Inye Ikpe",
          Hausa: "Yanke Hukunci"
        },
        iconName: "Scale",
        timeline: "Within 90 days after delivery of final addresses in court",
        constitutionalRights: "Section 36(7): Entitled to copy of the judgment within 7 days of delivery by physical application.",
        summary: {
          English: "The Judge reviews all evidence, states legal logic, decides if guilty or acquitted, and pronounces sentencing.",
          Pidgin: "When Judge clear him throat, tell you say you free, or say you guilty and give you fine or prison term.",
          Yoruba: "Ayẹwo gbogbo lẹta ẹri patapata, sísọ ohun ti ofin ri lori ejo, ati kíkede boya olujẹjọ bọ̀ kúrò ninu ẹsun tabi jẹbi pẹlu iyasọtọ ijiya rẹ.",
          Igbo: "Oge onye ọka ikpe na-atụle ihe niile, wee kpebie ma ị bụ onye mmehie ka ị bụghị, ma gwa gị ahụhụ ị ga-ata.",
          Hausa: "Lokacin da alkali zai karanta hukuncinsa bayan ya duba dukkan bayanan shari'a, sannan ya bayyana ko wanda ake zargi ya kubuta ko kuma zai tafi gidan yari."
        },
        fullExplanation: {
          English: "At this climax, the trial court issues a final verdict. If the judge finds that the prosecution failed to prove the case beyond a reasonable doubt, the defendant is 'Discharged and Acquitted'. If found guilty, the defense lawyer will raise an 'Allocutus' (pleading for a lighter sentence), before the judge formally sentences the defendant to jail, community service, or fines.",
          Pidgin: "Verdict day. If the judge find say police/DPP no prove case well with clear proofs, dem go free you (Discharged and Acquitted). If you guilty, your lawyer go plead for mercy (Allocutus) to reduce jail time.",
          Yoruba: "Ojo idajo gidi. Ti adajo ba ri pe agbofinro ko fidi ejo mule to, yoo dariji yin (Discharged and Acquitted). Sugbon ti ohun buruku ba fese mule, agbejoro yoo rawọ́ ẹbẹ alaye (Allocutus) lati dinku ijiya ko to di wipe adaje yapa.",
          Igbo: "Oge onye ọka ikpe na-ekpebi. Ọ bụrụ na e nweghị ihe doro anya, a ga-ahapụ gị ka ị laa. Ọ bụrụ na ikpe mara gị, ọka iwu gị ga-arịọ maka ebere tupu a tụọ gị mkpọrọ.",
          Hausa: "Ranar yanke hukunci. Idan jami'an shigar da kara basu gamsar da kotu ba, za a sake ku kyauta (Discharged and Acquitted). Idan kuma an same ku da laifi, lauyan ku zai yi rokon sauki (Allocutus)."
        },
        keySteps: [
          "Listen carefully to the legal principles mentioned by the judge during pronunciation.",
          "Initiate request for a certified true copy (CTC) of the Judgment immediately (constitution mandates 7 days).",
          "Discuss potential appeal tactics with your lawyer if the decision is unfavorable."
        ],
        commonPitfalls: [
          "Failing to document or request the certified copy of judgment promptly, delaying the statutory timeline to appeal."
        ]
      },
      {
        id: "appeal",
        title: "Appeal",
        titleTranslations: {
          English: "The Appeal Process",
          Pidgin: "The Appeal Step",
          Yoruba: "Atunwo Ejo (Bíbelà)",
          Igbo: "Mkpesa n'Ụlọ Ikpe Elu",
          Hausa: "Daukaka Kara"
        },
        iconName: "ChevronsUp",
        timeline: "Must file Notice of Appeal within 30 to 90 days of judgment",
        constitutionalRights: "Section 240-243: Constitutional right of appeal to the Court of Appeal against final decisions.",
        summary: {
          English: "Challenging the trial court's judgment at a higher court (Court of Appeal, and eventually Supreme Court).",
          Pidgin: "When you drag the judgment go high-level court like Court of Appeal or Supreme Court because you feel say the trial judge make mistake.",
          Yoruba: "Fifiranṣẹ ilana lati tako idajọ ile ẹjọ akọkọ ni ile ẹjọ ti o ga ju (Ile ẹjọ Ipinfunni tabi Ile ẹjọ ti o ga julo).",
          Igbo: "Ibufe ikpe ahụ gaa n'ụlọ ikpe kachasị elu iji gosi na onye ọka ikpe mere mkpebi na-ezighị ezi.",
          Hausa: "Kai kokawa ko kalubalantar hukuncin kotun farko zuwa gaban kotun daukaka kara ko kuma kotun koli."
        },
        fullExplanation: {
          English: "If either party (particularly the defendant) is unsatisfied with the judgment, they have a constitutional right to appeal. The appeal is not a retrial; instead, higher judges (Justices) review the written transcripts, records of proceedings, and legal brief of arguments to determine if the lower court made errors of law or facts. In Nigeria, the final destination of criminal litigation is the Supreme Court.",
          Pidgin: "If the judgment pain you, you get right to match am go up. No be fresh trial where dem go call witnesses again o! Dem just go read papers and find whether the lower judge follow real laws. Na Supreme Court be final boss.",
          Yoruba: "Ti idajo akọkọ ko ba tẹ yin lọrun, o ni ẹtọ lati kò o gbera lọ si ile-ẹjọ to ga ju (Court of Appeal). Nibẹ kii ṣe kootu tuntun nibi ti won ti n pe eleri; won yoo kan wo iwe akọsilẹ ati ijabo kootu lati mọ boya ododo lo ṣẹlẹ.",
          Igbo: "I nwere ikike ibufe ikpe gị n'ụlọ ikpe elu. Ha agaghị akpọ ndị akaebe ọhụrụ ma ọ bụ mee mkpọtụ. Ha ga-agụ naanị akwụkwọ iji hụ ma e nwere mmejọ tupu ha emezie ya.",
          Hausa: "Idan ba a gamsu da yanke hukunci ba, ana da damar daukaka kara. Kotun daukaka kara bata sake sauraren shaidu fili ba; kawai tana duba takardun shari'a ne karkashin binciken sassan dokoki."
        },
        keySteps: [
          "Instruct your lawyer to file a Notice of Appeal before the statutory window expires (30 days for criminal appeals).",
          "Monitor the compilation and transmission of court proceedings records from trial court registry to appeal registry.",
          "Retain a specialized appellate barrister to draft highly technical appellate briefs of arguments."
        ],
        commonPitfalls: [
          "Missing the strict filing deadline (failing to appeal within 30 days requires pleading for 'extension of time' which is costly and discretionary).",
          "Assuming that filing an appeal automatically halts jail time (must apply for a formal 'Stay of Execution')."
        ]
      }
    ]
  },
  civil: {
    id: "civil",
    title: "Civil Procedure",
    description: "The official steps used by individuals, families, or companies to resolve private disputes (like contract breaches, land ownership claims, or family divorces) in typical High Courts & Magistrates rules.",
    applicableLaw: "Civil Procedure Rules of various State High Courts / Federal High Court Rules",
    stages: [
      {
        id: "pre_action",
        title: "Pre-Action",
        titleTranslations: {
          English: "Pre-Action Consultation",
          Pidgin: "Pre-Action Advice & Letter",
          Yoruba: "Ìfọ̀rọ̀lọ̀ Kó Tó Di Ẹjọ́",
          Igbo: "Nkwurịta Okwu tupu Ikpe",
          Hausa: "Matakin Shawara Na Farko"
        },
        iconName: "HelpCircle",
        timeline: "Days to Weeks before initiating a lawsuit",
        constitutionalRights: "Encouraged by Rules of Court to resolve minor disputes through Alternative Dispute Resolution (ADR).",
        summary: {
          English: "Consulting a lawyer, sending a final Letter of Demand, and attempting quick alternative mediation first.",
          Pidgin: "Before you pay for court, you go reach lawyer, write warnings letter (Demand Letter), see whether both of you fit settle am for house.",
          Yoruba: "Ibẹrẹ pẹlu mimọ agbejoro rẹ, fifiranṣẹ lẹta kilọ (Letter of Demand), ati gbígbìyànjú láti parí aáyan láì kàn sí kootu.",
          Igbo: "Ịgwa onye ọka iwu gị ihe, iziga akwụkwọ ịdọ aka ná ntị, na ịgbalị ka e kpee ikpe ahụ n'ụzọ udo.",
          Hausa: "Sami shawara wurin lauya, aika takarda ta gargaɗi (Letter of Demand) da kuma kokarin sasanta kafin shiga kotu."
        },
        fullExplanation: {
          English: "A civil dispute starts with consulting a legal practitioner to check if a claim is legally actionable. To prove you are acting in good faith, many courts mandate pre-action protocols. This involves writing a formal demand letter giving the opponent last warning (usually 7 to 14 days) to settle or face litigation. Mediation or ADR is highly encouraged at this stage to save money and thousands of courtroom days.",
          Pidgin: "Na here you dey choose path. Your lawyer go check whether your matter get legal head or tail. Then dem go write 'Pre-action demand letter' to warn the other pattern make dem settle. ADR fit save you full bar of cash in legal files.",
          Yoruba: "Koko ejo yii ni gbigba imọran lọwọ amofin lori boya ejo rẹ ni ẹran lofin. O gbọdọ kọ lẹta ipebe (Letter of Demand) fun ẹni keji rẹ ki o le ṣe atunṣe dídùn laarin ọjọ keje tabi kẹtala. Isẹ itọsọna laarin yin yoo dinku inawo patapata.",
          Igbo: "Tupu e gaa n'ụlọ ikpe, a ga-eziga akwụkwọ ikpeazụ ka ha kwụọ ụgwọ ma ọ bụ mezie ihe emere. Nke a bụ 'Demand Letter'. Ikpe udo (Mediation) bụ ihe kacha mma emetụta n'oge a.",
          Hausa: "Matakin gaza jituwa inda zaka duba yiwuwar kai kara gun alkali. Lauya zai aika da takarda ta ƙarshe inda ake duba hanyoyin sulhu don guje wa babban asarar kudi a kotu."
        },
        keySteps: [
          "Collate all receipts, contracts, land titles, WhatsApp messages, or transcripts supporting your civil claim.",
          "Hire a solicitor to draft and dispatch a formal Letter of Demand to the proposed defendant.",
          "Keep open records of responses or settlement offers that could show your willingness to reconcile."
        ],
        commonPitfalls: [
          "Filing a lawsuit immediately without complying with statutory Pre-Action Directions, which can cause the judge to strike out your case with costs."
        ]
      },
      {
        id: "filing",
        title: "Filing Case",
        titleTranslations: {
          English: "Filing of Lawsuit",
          Pidgin: "Filing of Case & Payments",
          Yoruba: "Gbígbé Ẹjọ́ wọle (Fíláìnì/Filing)",
          Igbo: "Ịbanye Akwụkwọ Ikpe",
          Hausa: "Shigar da Kara Kotu"
        },
        iconName: "FilePlus",
        timeline: "Depends on paying court registry fees and processing (1-3 days)",
        constitutionalRights: "Section 36(1): General rights of access to courts of law for civil determination.",
        summary: {
          English: "Drafting the Statement of Claim, paying required filing fees, and registering the lawsuit with the court registrar.",
          Pidgin: "Typing the big papers like Statement of Claim, paying registration money to court treasury, and registering file.",
          Yoruba: "Rírá iwe sísọ ẹjo rẹ ati isANwo owo kootu lọwọ asẹda lati gba nọmba kootu rẹ.",
          Igbo: "Idegasị akwụkwọ ihe ị na-arịọ ụlọ ikpe, na ịkwụ ụgwọ niile ofin chọrọ tupu ha enye gị akara akwụkwọ ikpe.",
          Hausa: "Tsara takardar bukata da yanke kudin shiga na kootu don samun lamba ko rajistar gudanarwa."
        },
        fullExplanation: {
          English: "To begin, your solicitor prepares originating processes like a Writ of Summons or Originating Summons. Accompanying papers include a Statement of Claim detailing the dispute facts, Witness Depositions on oath, and physically indexed copies of all evidence. All papers are submitted to the High Court Registry, where official fees are paid and a distinct Suit Number (e.g., FHC/L/CS/101/2026) is assigned.",
          Pidgin: "Afele documents process. Your lawyer go prepare paper like Writ of Summons, Statement of Claim, and write the sweet statements of your witnesses. Dem go pay registration fee for court cashier make registry stamp the case paper, then give you Suit Number.",
          Yoruba: "Lati bẹrẹ, agbejoro rẹ yoo kọ iwe ipe (Writ of Summons) ati iwe ifọkutu ẹri (Statement of Claim). Awọn iwe wọnyi yoo sọ otitọ, ẹri ati ijẹrisi rẹ. Gbogbo rẹ ni a o kọ kọja si asẹda nibi ti iwọ yoo sanwo kootu ti won yoo si fun o ni Suit Number.",
          Igbo: "Onye ọka iwu gị ga-akwadebe 'Writ of Summons' ma ọ bụ 'Originating Summons'. Ha ga-enye gị 'Suit Number' pụrụ iche n'elu akwụkwọ ahụ ma kwụọ ego ofin karia.",
          Hausa: "Ubangida zai shirya kwararan takardu kamar Writ of Summons. Za a tattara bayanai da takardun shaidu don mika su ga sakataren kotu bayan an tabbatar da kudin shiga na doka."
        },
        keySteps: [
          "Ensure every key exhibit, photo, or contract mentioned is physically clean and attached to the claims file.",
          "Double-check registry receipts and pay only standard court fees to verify transparency."
        ],
        commonPitfalls: [
          "Failing to sign originating processes by an active, licensed legal practitioner, which renders the entire lawsuit null and void."
        ]
      },
      {
        id: "service",
        title: "Service of Process",
        titleTranslations: {
          English: "Service of Process",
          Pidgin: "Serving the Papers",
          Yoruba: "Fifun-ni ni Iwe Ejo (Isẹfísi)",
          Igbo: "Inye Ndị Ọzọ Akwụkwọ",
          Hausa: "Mika Takardun Kara"
        },
        iconName: "Truck",
        timeline: "Usually served within 14 days of filing",
        constitutionalRights: "Service is a fundamental pillar of Fair Hearing (Sec 36). Without proper service, any judgment made in absentia is void.",
        summary: {
          English: "The Court Bailiff delivers physical copies of the lawsuit to the defendant so they are officially aware.",
          Pidgin: "When Court Bailiff carry the case papers go find the Defendant, make he give am with hand so that he go know say case dey.",
          Yoruba: "Riran onṣẹ kootu (Bailiff) lọ lati gbe ẹda iwe ẹjọ lé ẹni ti o fi sun lọwọ ki o ba le mọ.",
          Igbo: "Mgbasa ozi site n'aka onye ọrụ ụlọ ikpe (Bailiff) iburu akwụkwọ ga-enye onye ị na-ebo ebubo ka ọ hụ ya anya abụọ.",
          Hausa: "Matakin da jami'in kotu ke kai takardar zargi ofis ko gidan wanda ake kara don tabbatar da adalci."
        },
        fullExplanation: {
          English: "Service of process is crucial. The law mandates that the Defendant must be formally notified. This is physically carried out by the Court Bailiff. If the defendant hides or evades personal service, your lawyer must apply to court for a 'Substituted Service' order. This permits pasting the court papers on their gate, publishing in nationwide daily newspapers, or sending via digital means.",
          Pidgin: "Dem must give defendant paper directly make he sign. If he dey run or hide head, your lawyer go beg judge for 'Substituted Service' make dem fit paste am for him house compound, print for newspaper, or email am.",
          Yoruba: "Ilana yii se pataki joju. Agbodo jẹ ki oju olujẹjọ ri iwe ẹjọ rẹ rẹ. Bailiff kootu yoo lọ gbe lé e lọwọ. Ti olujẹjọ ba ba n sápamọ́, amofin yoo beere lọwọ rẹ fun ilana afara (Substituted Service) fun pipọ mọ ogiri gate rẹ tabi títẹ́ si iwe-iroyin.",
          Igbo: "Inye akwụkwọ a sọrọ bụ isi ihe. Ọrụ a na-abanyere onye 'Bailiff' nke ụlọ ikpe. Ọ bụrụ na onye ahụ zoro ezo, ọka iwu gị ga-arịọ maka 'Substituted Service' ka e mawa ya n'ọnụ ụzọ ámá ya.",
          Hausa: "Idan wanda ake kara yana guje wa jami'in kotu, lauya zai nemi umurnin musamman (Substituted Service) don manna takardar a kofar gidansa ko fitarwa a jarida."
        },
        keySteps: [
          "Follow up with the Court Bailiff and pay the official mileage transport fees to avoid administrative delay.",
          "Ensure the Bailiff files an 'Affidavit of Service' at the court registry once papers are successfully delivered."
        ],
        commonPitfalls: [
          "Relying on informal delivery (e.g. sending court papers via your personal friend without official Bailiff participation)."
        ]
      },
      {
        id: "pleadings",
        title: "Pleadings",
        titleTranslations: {
          English: "Pleadings & Exchange",
          Pidgin: "Response & Arguments Set",
          Yoruba: "Pípin Ìwe Oro Ẹjọ́ (Pleadings)",
          Igbo: "Njikọ Akwụkwọ Abụọ",
          Hausa: "Cigaba da Tattaunawar Takardu"
        },
        iconName: "RefreshCw",
        timeline: "Statutory window between 30 to 42 days for physical filing of defense",
        constitutionalRights: "Both parties have a right to equal and fair opportunity to present their facts in defense/claims.",
        summary: {
          English: "The exchange of official claims and defenses: Defendant files Statement of Defense, and Plaintiff may respond.",
          Pidgin: "The other guy file side of draft (Statement of Defense). Two sides go swap records so no hide-and-seek stories.",
          Yoruba: "Awọn paṣipaarọ lẹta kootu: olujẹjọ yoo kọ iwe idaabobo tiyin (Defense), olufisùn si le fesi rẹ ti o ba ku nkan.",
          Igbo: "Oge onye ị na-ebo ebubo tinyere akwụkwọ nke ya 'Statement of Defence' iji gosi na ọ nweghị ihe ọjọọ o mere.",
          Hausa: "Matakin musayar takardun kariya (Statement of Defence) daga wanda ake kara tare da nuna hujjojin kowa."
        },
        fullExplanation: {
          English: "Once served, the Defendant must respond within a statutory period (e.g., 30 or 42 days depending on High Court Civil Rules). They draft a Statement of Defense, Witness Depositions on oath, and physically list their legal counter-evidence. If they fail to file on time, you can apply for 'Default Judgment' where the judge decides primarily on your undisputed claims.",
          Pidgin: "When the Defendant get papers, he get about 30 or 42 days based on Rules of court to answer. If he sleep or fail to answer with the defense list, the judge fit give 'Default Judgment' in favor of Plaintiff.",
          Yoruba: "Nigba ti wọn ba gba iwe ẹjọ rẹ, olujẹjọ ni akoko to to 30 tabi 42 days lati dahun. Wọn yoo kọ iwe idaabobo (Statement of Defense) ati idasile oro tiyin. Ti won ba kọ lati dahun ni akoko to tọ, o le bẹrẹ fun Idajo ifarabalẹ (Default Judgment).",
          Igbo: "Onye a bozuru ga-aza ikpe ahụ n'ime ụbọchị 30 ma ọ bụ 42. Ọ bụrụ na o meghị nke ahụ, ụlọ ikpe nwere ike inye gị 'Default Judgment' ozugbo.",
          Hausa: "Wanda ake kara yana da kwanaki 30 zuwa 42 don rubuta kariya. Rashin yin hakan zai bawa mai kara damar samun hukunci kai tsaye (Default Judgment)."
        },
        keySteps: [
          "Check the calendar closely—track when the Defendant was served to calculate their statutory limits.",
          "Prepare a 'Reply to Statement of Defense' if the defendant introduces fresh facts or claims in their response."
        ],
        commonPitfalls: [
          "Failing to track defendant's defense timeline, let them delay the layout indefinitely without pursuing court defaults."
        ]
      },
      {
        id: "pre_trial",
        title: "Pre-Trial",
        titleTranslations: {
          English: "Pre-Trial Case Management",
          Pidgin: "Pre-Trial Settlement Check",
          Yoruba: "Atunse Ifọrọwerọ (Pre-Trial)",
          Igbo: "Mmezi n'ihu Ọka Ikpe",
          Hausa: "Sauraron Kotu Kafin Shari'a"
        },
        iconName: "NotebookTabs",
        timeline: "Takes several weeks to set the rules and timeline",
        constitutionalRights: "Encouraged to simplify issues, settle facts and reduce timeline under Alternative dispute initiatives.",
        summary: {
          English: "Meetings with the Judge to outline the core legal issues, check admissibility of evidence, and seek settlements.",
          Pidgin: "When you and judge sit down check facts of paper make case clean, and see whether mediation fit still work.",
          Yoruba: "Ipade pẹlu adajọ lati tọka si pataki oran pato, ayẹwo eyi to gba lara awọn lẹta ẹri, ati isayan atunṣe.",
          Igbo: "Oge gị na onye ọka ikpe na-ahazi ihe ndị dị mkpa a ga-eleba anya n'oge ikpe, wepụ ihe ndị na-adịghị mkpa.",
          Hausa: "Sauraron alkali don tsara asalin matsalolin da kotu zata duba, hakan yana sauri da rage jinkiri."
        },
        fullExplanation: {
          English: "The 'Pre-Trial/Case Management Conference' is designed to prevent prolonged litigation. The judge sits with lawyers from both sides to narrow down issues, check if some documents can be admitted by mutual agreement, and check if settlement is possible. If settlement fails, court formalizes the trial schedule and issues a Case Management Report.",
          Pidgin: "This meets na to make case quick. Judge go call lawyers, check if dem can agree on facts make case sharp. If everything tight and settlement no go work, Judge go draw the line for real trial parameters.",
          Yoruba: "Ilana yii (Pre-Trial Conference) wà lati dinku igba kootu gigun. Adajọ yoo joko pẹlu awọn agbejoro lati fọ awọn asọye kootu, beere boya asọye to rọrun wà tabi lati gbe ejo lọ si adunadura. Ti o ba kuna, kootu yoo fun yin ni iwe eto igbẹjọ gidi.",
          Igbo: "Ihe a bụ 'Pre-Trial Conference'. Onye ọka ikpe na ndị ọka iwu abụọ na-ezukọ iji hụ na ikpe adịghị agbatị agbatị na ị chọpụta ma mmezi ọ bụla ga-arụ.",
          Hausa: "Taro na musamman don sauƙaƙe shari'a. Alkali zai tattauna da lauyoyi don gano wadanne takardu ne za a amince da su gaba daya ba tare da dogon jayayya ba."
        },
        keySteps: [
          "Instruct your legal representative to highlight uncontested documents to shorten full witness examination.",
          "Identify clearly if your matter can be resolved cleanly via Mediation center registries."
        ],
        commonPitfalls: [
          "Treating the pre-trial conference as a mere administrative formality and failing to map robust defense/offense questions."
        ]
      },
      {
        id: "trial",
        title: "Full Trial",
        titleTranslations: {
          English: "The Full Civil Trial",
          Pidgin: "The Civil Trial & Arguments",
          Yoruba: "Ìgbẹ́jọ́ Ejo gidi (Trial)",
          Igbo: "Ikpe Ikpe zuru ezu",
          Hausa: "Babban Zaman Shari'a"
        },
        iconName: "Gavel",
        timeline: "From 6 to 18 Months generally",
        constitutionalRights: "Section 36: Guaranteed the right to present claims and witnesses in front of an independent tribunal.",
        summary: {
          English: "Plaintiff opens case, calls witnesses who are cross-examined, then Defendant opens case, and both deliver written addresses.",
          Pidgin: "Na here fight start. You go climb witness box, talk your story, inside counter lawyer go turn your brain with tricky questions.",
          Yoruba: "Olifisun yoo dide ẹlẹri, won yoo se ibeere idaamu lowo wọn, lẹhinna olujẹjọ naa yoo dọ́gbọ́n tiyin di iwe sọfọ́n.",
          Igbo: "Oge onye gbara akwụkwọ na-eweta ndị akaebe ya, ha kwuo ihe ha ma, onye a bozuru emee otú ahụ, kpee ikpe maka asọmpi.",
          Hausa: "Zaman kotu inda kowane bangare ke gabatar da shaidu, kwararan takardu, da kuma gabatar da jawabin karshe na rubuce."
        },
        fullExplanation: {
          English: "The plaintiff opens by calling witnesses who swear by oath and testify based on their Witness Depositions. The defense cross-examines them to expose gaps. Then, the Defendant opens their defense and calls their witnesses, who are cross-examined by the Plaintiff. Finally, both lawyers write and 'Adopt' their written legal addresses summarizing their entire cases to the judge.",
          Pidgin: "Plaintiff go start by calling witnesses make dem talk under bible/quran weight. Defense go cross-examine dem. Then Defendant go take turn carry im own people show up. At the end, both lawyers go submit written addresses to the judge.",
          Yoruba: "Olufisùn yoo bẹrẹ igbesẹ nipa pipe awọn ẹlẹri ti wọn yoo bura lori Bibeli tabi Al-Qur'an. Awọn ẹgbẹ keji yoo bẹrẹ ibeere didan lowo won. Leyin yi olujẹjọ yoo gbe ẹri tiyin jade. Gbogbo rẹ yoo dopin pẹlu ifilọlẹ iwe akọọle pataki.",
          Igbo: "Ndị abụọ ga-akpọ ndị akaebe n'otu n'otu. Ha ga-aṅụ iyi ma kọọ akụkọ ha. Onye ọ bụla ga-ajụ onye nke ọzọ ajụjụ siri ike tupu ha ebunye akwụkwọ ikpeazụ 'Written Address'.",
          Hausa: "Mai kara zai fara gabatar da shari'a. Lauyan kowane bangare zai kware wajen yiwa shaidu tambayoyi na dabara don binciko gaskiya kafin rubuta tare da gabatar da jawabi ga alkali."
        },
        keySteps: [
          "Arrive at court early; coordinate with your witnesses to ensure they are calm and familiar with their written depositions.",
          "Maintain absolute calm during tough cross-examinations; answer only what you know to keep credibility."
        ],
        commonPitfalls: [
          "Witnesses giving oral testimonies that conflict or contradict their written court depositions."
        ]
      },
      {
        id: "judgment",
        title: "Judgment",
        titleTranslations: {
          English: "Judgment & Enforcements",
          Pidgin: "Judgment & Execution of Case",
          Yoruba: "Ìdájọ́ ati Mú-Ṣẹ rẹ (Judgment)",
          Igbo: "Ikpe na Mmejuputa Ofin",
          Hausa: "Hukunci da Hanzari"
        },
        iconName: "Scale",
        timeline: "Must be delivered within 90 days of closing addresses",
        constitutionalRights: "Section 36(7): Copy of the judgment must receive official signature and release for execution rights.",
        summary: {
          English: "The Judge issues a final legal binding ruling. If victorious, the plaintiff applies to execute enforcement writs.",
          Pidgin: "Judge go declare who win and who lose. If you win, you fit start tracking writs to lock property, seize cash if dem fail pay.",
          Yoruba: "Kíkede ẹni ti o jawe olubori ninu ẹjọ gẹgẹ bi ofin ati lilo ipa (Enforcement/Execution/Sheriff) lati gba ẹtọ rẹ.",
          Igbo: "Owu onye ọka ikpe na-ekwu onye meriri ma ọ bụ onye meriri. Ọ bụrụ na ị meriri, i nwere ikike 'Execution' iji nweta ihe ọjọọ meere gị.",
          Hausa: "Bayyana wanda ya ci shari'a daga alkali hanzari. Idan ka yi nasara, zaku nemi izinin karbar hakkinku ta hanyar jami'an kotu."
        },
        fullExplanation: {
          English: "The court delivers its final judgment. If plaintiff wins, they receive remedies like Special Damage awards, injunction orders, or declaration of title. If the losing Defendant fails to comply, the winning party must initiate enforcement, such as a Writ of Fifa (to seize property), a Garnishee Order (to seize money from the losing party's bank account), or a Writ of Possession (for land).",
          Pidgin: "Judge go read judgment. If you win, and the other side no pay, your lawyer go start Garnishee Order to block their banks directly, or apply Writ of Fifa to carry their cars, properties or land.",
          Yoruba: "Kootu yoo gbe idajo jade. Ti o ba jawe olubori o le bẹrẹ fun riran awọn olopa (Sheriff) pẹlu Writ of Fifa lati gba ile, ọkọ tabi fi lilọ kootu dídènú akọọlẹ banki wọn duro (Garnishee Order). Amọ lẹhin yi, won le fi nkan bale fun atunwo ejo.",
          Igbo: "Onye ọka ikpe ga-enye onye ọ bụla ihe kwekọrọ na mkpebi ya. Ọ bụrụ na onye furu efu jụrụ ịkwụ ụgwọ, ọka iwu gị ga-aga ga-enweta 'Garnishee Order' n'aka ụlọ akụ ha.",
          Hausa: "Alkali zai yanke hukunci. Idan ka yi nasara kuma wanda aka kora bai biya ba, alkali zai ba ku umurnin (Garnishee ko Writ of Fifa) don karbar kudi ko kariya daga gungun kadarorinsa."
        },
        keySteps: [
          "Secure a certified copy (CTC) of the entire ruling process before taking any enforcement action.",
          "Identify the debtor's main active banking relationships to initiate direct bank-fines (Garnishee Order)."
        ],
        commonPitfalls: [
          "Undertaking self-help enforcement (like bringing personal thugs or armed military to seize properties instead of court-appointed Sheriffs)."
        ]
      }
    ]
  },
  appeal: {
    id: "appeal",
    title: "Appeal Process",
    description: "The strict, technical sequence used when a party believes the trial court judge made errors of law or facts, seeking a revision at the Court of Appeal of Nigeria.",
    applicableLaw: "Court of Appeal Act / Court of Appeal Rules",
    stages: [
      {
        id: "notice",
        title: "Notice of Appeal",
        titleTranslations: {
          English: "Notice of Appeal",
          Pidgin: "Notice to Appeal (The Warning)",
          Yoruba: "Fífa Iwe Atunwo Ẹjọ́ (Ìkìlọ̀)",
          Igbo: "Akwụkwọ Mkpesa Ọrụ",
          Hausa: "Sanarwa Ta Musamman"
        },
        iconName: "FileMinus",
        timeline: "Civil appeals: 3 months; Criminal appeals: 90 days of judgment",
        constitutionalRights: "Sections 240-243: Absolute constitutional rights of appeal on points of law/constitutions.",
        summary: {
          English: "Drafting and filing a formal 'Notice of Appeal' containing the exact Grounds of Appeal at the registry.",
          Pidgin: "Writing a formal list of warnings to state the exact points wey the first Judge take fail.",
          Yoruba: "Kíkọ ati fifiranṣẹ iwe ifọfọfẹ (Notice of Appeal) lati tako awọn abala pato ti adajo fẹyà sí.",
          Igbo: "Ịhazi obere akwụkwọ gị ebe ị na-akọwa 'Grounds of Appeal'—ihe onye ọka ikpe mere na-ezighị ezi.",
          Hausa: "Tsara takardar sanar da kotu cewa zaka daukaka kara dauke da dalilai gamsassu cikin wa'adin da doka ta bayar."
        },
        fullExplanation: {
          English: "The Appeal starts by filing a 'Notice of Appeal' in the Registry of the trial court. This vital document outlines the 'Grounds of Appeal' (the specific legal, factual, or procedural errors made by the trial judge) and the 'Reliefs' (what you want the higher court to do e.g. set aside the judgment). The regulatory timelines are strict—once passed, you must seek leave for extension of time.",
          Pidgin: "Step one na to write 'Notice of Appeal'. You go list out the exact points ('Grounds') where the lower judge take write mistakes, plus wetin you want the big Court of Appeal justices make dem do for you. Timeline strict, keep eye for am!",
          Yoruba: "Nibi lo ti bẹrẹ. Iwọ yoo kọ iwe Atunwo (Notice of Appeal) to n ṣafihan awọn aṣiṣe (Grounds) ti adajo akọkọ se, ati ohun pato ti o n fẹ (Reliefs). Alaye yii gbọdọ dé kootu ni kiakia o nitori ofin to akoko mọ́le.",
          Igbo: "Emume mbu bụ 'Notice of Appeal'. Ọ ga-ebu 'Grounds of Appeal'—ebe onye ikpe ahụ mehiere na ihe ị chọrọ ka ha meziri gị. Ọ bụrụ na oge agafere, ị ga-achọ ikike pụrụ iche.",
          Hausa: "Ana fara daukaka kara ne ta mika takardar sanarwa a sakatariyar kotun farko. Wannan takarda tana dauke da kwararan dalilai na kuskure da alkali ya tafka."
        },
        keySteps: [
          "Instruct your legal counsel to meticulously structure the grounds of appeal—clarity is essential.",
          "Pay the mandatory court registry filing fees to register and seal the Notice of Appeal."
        ],
        commonPitfalls: [
          "Filing 'Grounds of mixed law and fact' without obtaining formal legal permission (Leave to Appeal) from the judge first."
        ]
      },
      {
        id: "compilation",
        title: "Compilation of Record",
        titleTranslations: {
          English: "Compilation of Records",
          Pidgin: "Gathering of Court Records",
          Yoruba: "Ìparapọ̀ Akọsílẹ Kootu (Compilation)",
          Igbo: "Chịkọta Akụkọ Mkpọrọ",
          Hausa: "Tattara Fayilolin Kotu"
        },
        iconName: "Library",
        timeline: "Usually within 60 days of filing the appeal notice",
        constitutionalRights: "Section 36: Both parties are entitled to equal access to clean, certified records of the lower court proceedings.",
        summary: {
          English: "Gathering and printing all proceedings, rulings, exhibits, and transcripts of the trial court.",
          Pidgin: "Printing and gathering all the statements, exhibits, and judgments that happened during the first trial.",
          Yoruba: "Ikojọpọ gbogbo iwe, awọn ẹri fọto tabi akọsilẹ ati awọn nkan ti wọn sọ ninu ile ẹjọ kootu àtijọ́.",
          Igbo: "Ịkpọkọta na ibipụta akwụkwọ niile nke ihe niile emere na kootu mbụ—'Record of Appeal'.",
          Hausa: "Hadawa da buga dukkan bayanan sirri, takardun kariya, da tattaunawa da alkali na kotun farko don kura-kuri."
        },
        fullExplanation: {
          English: "Since appeal is not a fresh trial, appellate justices decide solely based on physical court records. These records of court files (proceedings, pieces of evidence, written statements) are gathered. In Nigeria, the trial court registrar handles this, but if they fail, the Appellant's lawyer can gather these files personally in an exercise known as 'Settlement/Compilation of Records'.",
          Pidgin: "Appeal court justices no dey call fresh witnesses. Gbelu is based purely on papers. The trial court registry go pack all the transcripts of wetin happen inside magistrate or high court join inside 'Record of Appeal' make dem type and bind am cleanly.",
          Yoruba: "Adajọ Atunwo ko ni pe eleri tuntun; wọn yoo joko pẹlu akọsilẹ gbogbo lati kootu gidi. Won o kó iroyin, ẹri, ati orin kika kootu jọ, lati di 'Record of Appeal'. Alaye yii gbọdọ sọtọ lati rọrun fun adajọ ni Court of Appeal.",
          Igbo: "Ebe ọ bụ na ọrụ na kootu elu adịghị eme ọhụrụ, onye ikpe elu na-agụ naanị akụkọ nke kootu mbụ dere. Onye ọrụ ụlọ ikpe (Registrar) ga-ejikọta akwụkwọ ndị a niile.",
          Hausa: "Tunda babu sabon sauraron shaidu a kotun daukaka kara, ana yanke hukunci ne dangane da rubutattun dukkan bayanan kotun farko."
        },
        keySteps: [
          "Attend 'Settlement of Records' sessions at the lower court registrar's office.",
          "Check that critical exhibits or rulings are not omitted from the final bound Records."
        ],
        commonPitfalls: [
          "Omission of vital exhibits by administrative error, leaving your appellate barristers with missing arguments."
        ]
      },
      {
        id: "transmission",
        title: "Transmission of Record",
        titleTranslations: {
          English: "Transmission of Record",
          Pidgin: "Sending the Records up",
          Yoruba: "Yíyí Akọsílẹ Gbera lọ si Kootu Giga (Transmission)",
          Igbo: "Inye Ndị Elu Akwụkwọ",
          Hausa: "Mika Karar zuwa Kotun Gaba"
        },
        iconName: "Navigation",
        timeline: "Usually within 14 days of compiling the records",
        constitutionalRights: "Once transmitted, the lower court loses jurisdiction, staying any enforcement power.",
        summary: {
          English: "Formally delivering the bound 'Record of Appeal' to the Court of Appeal Registry to enter the appeal.",
          Pidgin: "Officially carrying the heavy bound books to the Court of Appeal registry, where dem go give case a fresh Appeal Suit Number.",
          Yoruba: "Fifiranṣẹ iwe idajọ ati awọn ẹri ti a so pọ si kootu Atunwo nibi ti wọn yoo ti fun yin ni Appeal Number.",
          Igbo: "Ibufe akwụkwọ ndị ahụ zuru ezu gaa n'ụgbọ njikọ 'Appellate Registry' ka ikpe ahụ nwee nọmba ọhụrụ.",
          Hausa: "Mika takaddun gaba daya zuwa sakatariyar babbar kotun daukaka kara domin fara zaman tattaunawa a hukumance."
        },
        fullExplanation: {
          English: "After compiling, the records are formally transmitted (submitted) to the Court of Appeal registry. Once the records are entered, the lower trial court loses jurisdiction over the matter. The appeal is officially marked as 'Entered', and the appeal court registry gives it a fresh Court of Appeal suit number (e.g., CA/L/102/2026).",
          Pidgin: "Once registry stamp and carry the bound records go Court of Appeal database, appeal is 'Entered'. The trial court cannot do any enforcement again. Case go get fresh appeal coordinate.",
          Yoruba: "Lẹhin gbogbo iṣẹ yii, wọn yoo gbe iwe ti a so pọ yii si kootu Atunwo (Court of Appeal). Ni kete to ba de tẹ́lẹ̀ kootu isalẹ padanu agbara lati ṣe ohunkohun. Wọn yoo fun ejo ni Suit Number tuntun fun Atunwo.",
          Igbo: "N'oge e sụgharịrị akwụkwọ ndị a gaa n'ụlọ ikpe elu, kootu mbu enweghị ike imekwu ihe ọ bụla. Ị ga-enweta akara ọhụrụ kwekọrọ na 'Entered'.",
          Hausa: "Mika bound records zuwa kotun daukaka kara don shigar da ita. Kotun farko yanzu bata da ikon yin komai akan lamarin."
        },
        keySteps: [
          "Ensure that the transmit letters have official stamps and dates of receipts from the Court of Appeal registrar.",
          "Keep an eye on the transmission docket, monitoring when the specific appeal receives his formal Suit coordinate."
        ],
        commonPitfalls: [
          "Waiting for registry staff to transmit records without proactive checks, resulting in files sitting in folders for years."
        ]
      },
      {
        id: "briefs",
        title: "Filing of Briefs",
        titleTranslations: {
          English: "Filing of Briefs",
          Pidgin: "Exchange of Written Briefs",
          Yoruba: "交換 Lẹta Ofin (Exchange of Briefs)",
          Igbo: "Inye Ndị Ọzọ Akwụkwọ Ahụ",
          Hausa: "Sauya Rubutattun Kalubale"
        },
        iconName: "FileSpreadsheet",
        timeline: "Appellant: 45 days to file; Respondent: 30 days to reply",
        constitutionalRights: "Section 36: Guaranteed rights to written procedures to outline defense answers.",
        summary: {
          English: "The exchange of technical legal arguments: Appellant Brief, Respondent Brief, and Appellant Reply Brief.",
          Pidgin: "When lawyers type absolute legal facts and swap. No oral shouting too much, just high-class legal logic papers.",
          Yoruba: "Paṣipaarọ awọn iwe asọye ofin didasilẹ lati tako tabi lẹhin ẹnu ara yin.",
          Igbo: "Oge ndị ọka iwu nke ndị abụọ na-ede akwụkwọ mbido abụọ 'Appellant's Brief' na 'Respondent's Brief' nke nwere echiche ofin.",
          Hausa: "Tattaunawar musamman ta hanyar canjin takaddun kariya na rubuce tsakanin masu daukaka kara da masu amsawa."
        },
        fullExplanation: {
          English: "This stage is heavily technical. The Appellant’s lawyer drafts and files the 'Appellant's Brief of Argument' outlining why the judgment should be upturned. The Respondent must respond within 30 days with a 'Respondent's Brief of Argument' supporting the judge's original logic. If needed, Appellant files a 'Reply Brief' resolving new legal points.",
          Pidgin: "This part na purely brain work. Your barrister go draft heavy laws of appeal inside 'Appellant Brief'. The opponent lawyer must answer inside 30 days with 'Respondent Brief' explaining why trial judge did fine. The papers go show judge deep facts.",
          Yoruba: "Nibi li ija iwe ti wa. Agbejoro rẹ yoo kọ iwe ofin lile (Appellant's Brief) lati tako adajo. Ẹni keji gbọdọ sọda rẹ pẹlu tẹmpili tirẹ (Respondent's Brief) laarin 30 days lati gbe lẹhin idajo atijọ.",
          Igbo: "Akwụkwọ ndị a siri ezigbo ike. Ha na-ebu ebubo na ofin gbagọrọ agbagọ nke ọma. Onye ọka iwu gị ga-achọta ofin ndị kwekọrọ na mkpa ya.",
          Hausa: "Lauyan mai daukaka kara zai rubuta taƙaitaccen bayani (Appellant's Brief of Argument). Lauyan wanda ake kara dole kuma ya shirya tasa takardar kariya cikin kwanaki 30."
        },
        keySteps: [
          "Confirm that your barrister files the Appellant's Brief within the statutory 45 days threshold after transmission.",
          "Check that service of your legal briefs to the opponent's chamber is properly executed and logged."
        ],
        commonPitfalls: [
          "Exceeding the 45-day window without an application for 'Out of Time' processing fees."
        ]
      },
      {
        id: "hearing",
        title: "Hearing of Appeal",
        titleTranslations: {
          English: "The Appeal Hearing",
          Pidgin: "Oral Hearing & Adoption",
          Yoruba: "Ìgbẹ́jọ́ loju pẹpẹ Atunwo (Hearing)",
          Igbo: "Ikpe n'ihu Ndị Ọka Ikpe Elu",
          Hausa: "Zaman Kotun Daukaka Kara"
        },
        iconName: "Gavel",
        timeline: "Completed in a single day of court session",
        constitutionalRights: "Section 36: Entitled to be presented and backed by qualified advocates in an open session.",
        summary: {
          English: "Lawyers appear before a panel of 3 or 5 Justices, make brief verbal points, and formally Adopt their Briefs.",
          Pidgin: "Lawyers wear wig and gown, show face before 3 or 5 mighty justices, talk small oral summaries, then formalize/adopt their letters.",
          Yoruba: "Awọn agbejoro yoo joko pẹlu adajo nla mẹta tabi marun lori pẹpẹ, wọn yoo sọ asọye riran lẹnu, ki wọn so iwe pọ.",
          Igbo: "Oge ndị ọka iwu na-eguzo n'ihu ọha Justices 3 ma ọ bụ 5, buru akwụkwọ ha n'otu n'otu wepụta ya n'ihu ọha.",
          Hausa: "Lauyoyi zasu bayyana gaban alkalai guda 3 ko 5 na musamman don karanto asalin bayanan hujjojin nasu."
        },
        fullExplanation: {
          English: "On the date of hearing, lawyers for both sides appear in wig and gown before a panel of 3 (or 5 for constitutional matters) Court of Appeal Justices. There are no witnesses or cross-examinations. The lawyers simply point out highlight areas of their arguments, answer tough questions from the Justices, and 'Adopt' their written briefs. Once adopted, the court reserves its judgment.",
          Pidgin: "Hearing day. wig and gown go bami logic! No witnesses inside court. Lawyers go just stand before 3 or 5 Justices, answer heavy legal queries, then say 'We Adopt our written briefs'. Once adopted, Judge go go back home to think.",
          Yoruba: "Ojo idajo Atunwo ni eyi. Awọn agbejoro ti wọn wọ aṣọ wig ati gown yoo joko lọgan lẹnu kootu niwaju awọn adajọ nla mẹta tabi marun. Wọn kò ni pe eleri mọ́; wọn yoo kan ṣe akọle oro, dahun ibeere ti adajọ ba bi wọn, ki won si sọ pe ki wọn fọwọ́ si iwe Atunwo.",
          Igbo: "Ndị ọka iwu na-abịa n'ihu Justices 3 ma ọ bụ 5. Enweghị ndị akaebe na-agba aka n'oge a. Ha ga-aza ajụjụ niile ndị ọka ikpe ga-ajụ ha, wee sị 'We Adopt'.",
          Hausa: "Ana shiga zaman tattaunawar gaske inda lauyoyi ke gabatar da rubuce-rubucen su gaban alkalai ko Justices guda uku karkashin amsa wasu rukunin tambayoyi."
        },
        keySteps: [
          "Accompany your counsel to watch the high-level legal logic display—education in court arguments is precious.",
          "Ensure your barrister is fully prepared for impromptu queries by study of relevant precedents."
        ],
        commonPitfalls: [
          "Failing to appear or show up because of confusion, causing the appeal to be decided solely on the files or struck out."
        ]
      },
      {
        id: "judgment",
        title: "Judgment",
        titleTranslations: {
          English: "Final Appeal Judgment",
          Pidgin: "Final Court Appeal Verdict",
          Yoruba: "Ìdájọ́ pẹlu Atunwo (Verdict)",
          Igbo: "Ikpe ikpeazụ nke Elu",
          Hausa: "Hukunci Na Karshe"
        },
        iconName: "Scale",
        timeline: "Strictly within 90 days after formal briefing adoption",
        constitutionalRights: "Section 233: Right to appeal to the Supreme Court of Nigeria as the ultimate apex court of the land.",
        summary: {
          English: "The Court of Appeal Justices issue their written decision, upholding or upturning the lower trial court's ruling.",
          Pidgin: "Justices go call final day, read opinion logic and say whether trial judge did mistakes or he followed perfect law direction.",
          Yoruba: "Kíkede adadakun nla lọwọ awọn adajọ Atunwo, boya won fi tọwọ́ si idajo atijọ tabi wọn wó o lulẹ.",
          Igbo: "Justices ga-ekwu ihe ha kpebi riri ma mmebi mbu nwetatara ndụmọdụ ma ọ bụ na o nwetaghị.",
          Hausa: "Alkalai zasu yanke hukunci na karshe, idan kuma ba a gamsu ba to ranar daukaka kara zuwa kotun koli."
        },
        fullExplanation: {
          English: "The three Justices deliver their written opinions, either dismissing the appeal (meaning the lower court was right) or allowing the appeal (meaning they set aside or altered the trial court's judgment). Decisions at the Court of Appeal are arrived at by a majority of the Justices. If a party remains unsatisfied on constitutional or heavy points of law, they have a final option to appeal to the Supreme Court of Nigeria.",
          Pidgin: "Final talk. The 3 Justices go debate. If dem dismiss appeal, trial court keep its logic wins. If dem allow appeal, that trial judgment don crash on floor. If you still angry, Supreme Court na your last terminal bus-stop.",
          Yoruba: "Awọn adajọ nla mẹta yoo kede ipinnu wọn. Ti wọn ba kọ itẹ Atunwo (Dismissed), adajo isalẹ ni ẹtọ; ṣugbọn ti wọn ba gbà a, idajo atijọ yoo wọle patapata. Olubori yoo lẹto lati kò ejo to ba jin loran lọ si Supreme Court.",
          Igbo: "Oge ikpeazụ. Justices abụọ ọ bụla kwekọrọ na mkpebi ga-abụ onye meriri. Ọ bụrụ na ikpe ahụ adịghị mma ọzọ, i nwere ike ibupụ ya gaa n'Ụlọ Ikpe kachasị elu—'Supreme Court'.",
          Hausa: "Masu yanke hukunci guda uku zasu bayyana matsayinsu. Idan kuma basu sasantar da ku ba to kotun gaba daya kuma ta karshe ita ce Kotun koli ko Supreme Court."
        },
        keySteps: [
          "Get the certified true copies of the judgements of all Justices (even if dissenting opinion is present).",
          "If the case involves a constitutional interpretation, begin immediate drafting for the Supreme Court within 30 days."
        ],
        commonPitfalls: [
          "Assuming that the Court of Appeal is the visual end, failing to prepare for a swift counter-appeal by the other side to the Supreme Court."
        ]
      }
    ]
  }
};

export const sampleQuizQuestions: QuizQuestion[] = [
  {
    id: "quiz_1",
    scenario: "Musa is arrested by the police on a Friday evening over a landlord-tenant dispute. The police station officer demands ₦50,000 to sign his administrative bail, claiming bail is only free during weekdays.",
    procedureType: "criminal",
    options: [
      {
        text: "Musa must pay the money as bail is only free in courts, not at police stations.",
        isCorrect: false,
        explanation: "This is incorrect. Police station bail is officially free, and any monetary demand represents extortion."
      },
      {
        text: "Bail is officially free. Musa's relative should insist on his release or contact human rights attorneys, citing Sec 35 of the Constitution.",
        isCorrect: true,
        explanation: "Correct! Section 35 of the 1999 Constitution and ACJA guarantee that bail is free, and suspects must be released or charged within 24-48 hours."
      },
      {
        text: "Police have the legal right to hold Musa for up to two weeks without court representation because landlords are powerful.",
        isCorrect: false,
        explanation: "No. The Constitution limits detention without a court order to a maximum of 48 hours."
      }
    ]
  },
  {
    id: "quiz_2",
    scenario: "Chief Charles wants to sue Emeka for breach of a business contract. Charles wants to bypass writing a warning letter or talking to Emeka, and demands his lawyer file a lawsuit in court immediately.",
    procedureType: "civil",
    options: [
      {
        text: "The lawyer must file immediately. Demanding letters are a unnecessary waste of money.",
        isCorrect: false,
        explanation: "Incorrect. Skipping pre-action warnings often leads to cases being struck out with punitive costs by judges."
      },
      {
        text: "In Nigeria, civil rules require pre-action protocols (Letter of Demand & settlement attempts) before filing. Charles should follow this tool.",
        isCorrect: true,
        explanation: "Correct! Pre-action protocols and Alternative Dispute Resolution (ADR) efforts are mandatory steps before a judge will hear most civil disputes."
      },
      {
        text: "Civil cases must always start by arresting the defendant at their business premises first.",
        isCorrect: false,
        explanation: "No! Civil disputes do not involve arrests or police interventions unless a criminal element is present."
      }
    ]
  },
  {
    id: "quiz_3",
    scenario: "The High Court delivered a judgment against Amina on May 1st. In October of that year, Amina decides she wants to appeal the judgment because her trial lawyer was absent during key trials.",
    procedureType: "appeal",
    options: [
      {
        text: "Amina is within standard time; she can file her appeal whenever she feels ready.",
        isCorrect: false,
        explanation: "Incorrect. Standard appeal times in Nigeria are strict—normally 3 months for civil and 90 days for criminal matters."
      },
      {
        text: "Five months have passed. Amina's standard window has expired. Her lawyer must now file a costly discretionary application for 'Extension of Time'.",
        isCorrect: true,
        explanation: "Correct! Passing the 3-month/90-day appeal timeline requires seeking formal permission from the Court of Appeal to file out of time."
      }
    ]
  }
];

export const quickTermsList = [
  { term: "Bail is officially free", hint: "Administrative bail vs Court bail" },
  { term: "Nolle Prosequi", hint: "State power to withdraw criminal prosecution" },
  { term: "Section 36 Constitution", hint: "The golden pillar of Fair Hearing rights" },
  { term: "Writ of Summons", hint: "Document used to start civil lawsuits" },
  { term: "Garnishee Order", hint: "Directly seizing legal debt from bank accounts" },
  { term: "Bench Warrant", hint: "Arrest warrant issued due to absence in court" },
  { term: "Allocutus", hint: "Pleading for mercy before sentence is read" }
];
