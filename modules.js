/* modules.js - Define training modules for the CSA Cyber Lab simulation */
  export const modules = {
  phishing: {
    name: 'Phishing',
    description: 'Phishing is the attempt to trick you into revealing sensitive information—like passwords or bank details—by posing as a trustworthy entity in electronic communications.',
    indicators: [
      'Suspicious URLs: mismatched domains, tinyurl/bit.ly links, misspellings.',
      'Urgency or Threats: "Your account will be closed", "Immediate action required."',
      'Unexpected Attachments: macros (.docm, .xlsm) that prompt enabling content.',
      'Generic Greetings: "Dear Customer" instead of your name.',
      'Inconsistent Sender: reply-to address doesn’t match the "From" domain.'
    ],
    bestPractices: [
      'Hover over links before clicking.',
      'Verify sender email against known addresses.',
      'Contact the organization directly (don’t use embedded links).',
      'Report phishing to your IT/Cyber Security Authority (CSA) – Call 292.'
    ],

         missions: {
          easy: {
            title: "Mission 1: CSA Threat",
            brief: "CSA helpdesk has reported suspicious emails. Sort out the obvious phishing attempts."
          },
          medium: {
            title: "Mission 2: CEO’s Inbox Compromised",
            brief: "The CEO’s account may be compromised. Spot the sneaky ones quickly."
          },
          hard: {
            title: "Mission 3: Undercover Ops",
            brief: "You’re inside a hostile network. These attacks are subtle—stay sharp!"
          }
        },
    questions: {
      easy: [
        { text: "Your bank needs verification—click here!", isCorrect: true, url: "https://gbcbankplc.com/aim/verify" },
        { text: "Team meeting agenda attached. Annual Report.pdf", isCorrect: false },
        { text: "Storage full— log in now to expand quota.", isCorrect: true, url: "https://storage.copyfiles.com/login" },
        { text: "Submit timesheet by Friday.", isCorrect: false },
        { text: "Meeting is scheduled tomorrow at 2 PM.", isCorrect: false },
        { text: "You've won a $1000 gift card—claim now!", isCorrect: true, url: "http://freegiftcard-now.net" },
        { text: "Unusual login detected. Reset your password immediately.", isCorrect: true, url: "https://secure-login-update.com" },
        { text: "Lunch is scheduled with the HR team at 12 noon.", isCorrect: false },
        { text: "Update your mailbox to avoid deactivation.", isCorrect: true, url: "https://mail-quota-alert.com" },
        { text: "Project discussion moved to Thursday.", isCorrect: false }
      ],

      medium: [
        { text: "H.E Mahama is giving Ghs10,000.00 to Ghanaians. Click here to claim!", isCorrect: true, url: "https://pdd.gh.999yes.xyz/gh/?guid=4170150&key=friend" },
        { text: "Visit our website for more info: https://gifec.gov.gh",              isCorrect: false },
        { text: "Register now and thank me later, I just confirmed and it's genuine.",isCorrect: true, url: "https://anglogoldhuasen.com/?invitation_code=49002" },
        { text: "Welcome to Controller and Accountant General Department. Click here to register!", isCorrect: false, url: "https://www.gogpayslip.com/index.php?action=register" },
        { text: "Confirm software license via link.",                              isCorrect: true,  url: "https://license.gtech.com/confirm" },
        { text: "“We’ve noticed unusual activity—please verify your account here: https://secure-bank-verify.com/login”", isCorrect: true },
        { text: "“Congratulations You’ve won a $50 gift card—claim now at https://company-rewards.xyz”", isCorrect: true },
        { text: "“Download Updated_Policy.docm and enable macros to read it”",   isCorrect: true },
        { text: "“You are due a refund—submit bank details via https://govtax-refund.info”", isCorrect: true },
        { text: "“Your password expires today—reset here: https://intranet.company/reset”", isCorrect: true }
      ],
      hard: [
        { text: "“Invoice attached from invoicing@their-domain.com”",            isCorrect: false },
        { text: "“View webinar details here: https://event-platform.com/details”", isCorrect: false },
        { text: "“Support flood relief—donate now at relief@help-ngo.org”",       isCorrect: false },
        { text: "“Someone viewed your profile—see who at http://linkedin-view.com”", isCorrect: true },
        { text: "“Your package is delayed—track claim here: https://track-shipping.com”", isCorrect: false },
        { text: "“Join link for meeting: https://unknown-meetings.com/join”",     isCorrect: false },
        { text: "“Event confirmation: You’re registered—details on official portal”", isCorrect: false },
        { text: "“Download your final grade report from the student portal”",      isCorrect: false },
        { text: "“Confirm your recent order via our verified e-commerce portal”",   isCorrect: false },
        { text: "“Charity appeal during flood relief from relief@help-ngo.org”",   isCorrect: false }
      ]
    }
  },

  malware: {
    name: 'Malware',
    description: 'Malware (malicious software) is code designed to infiltrate, damage, or gain unauthorized access to your computer or network.',
    indicators: [
      'Untrusted Downloads: .exe files from pop-ups or torrent sites.',
      'Removable Media: unknown USB sticks that auto-run malicious installers.',
      'Trojanized Updates: fake “security patch” or “Flash Player” installers.',
      'Macro-Enabled Documents: Office files asking you to enable macros.',
      'Keygens/Cracks: tools that disable antivirus and deliver embedded payloads.'
    ],
    bestPractices: [
      'Only install software from official stores or vendor sites.',
      'Disable auto-run on removable media.',
      'Keep OS and apps updated via built-in updaters.',
      'Never enable macros unless you’re certain of the sender.',
      'Use reputable antivirus/endpoint protection.'
    ],
        missions: {
      easy: {
        title: "Mission 1: Rogue Downloads",
        brief: "The network’s antivirus is flagging unknown .exe files. Identify the obvious malware threats before they execute."
      },
      medium: {
        title: "Mission 2: USB Ambush",
        brief: "Employees found unlabelled USB drives around the office. Quickly separate safe media from malicious payloads."
      },
      hard: {
        title: "Mission 3: Stealth Infection",
        brief: "A sophisticated Trojan is hiding in legitimate software updates. Spot the ones that carry the kill-switch."
      }
    },
    questions: {
      easy: [
        { text: "Unknown .exe offering free games—download.", isCorrect: true },
        { text: "PDF invoice from verified supplier.", isCorrect: false },
        { text: "USB drive labeled “Bonuses” found.", isCorrect: true },
        { text: "Installer from vendor’s official site.", isCorrect: false },
        { text: "report.docm asks to enable macros.", isCorrect: true },
        { text: "Training brochure with no macros.", isCorrect: false },
        { text: "Pop-up “FreeAntivirus.exe” install now.", isCorrect: true },
        { text: "Security tool from corporate portal.", isCorrect: false },
        { text: "Torrent site software update.", isCorrect: true },
        { text: "CRM tool from corporate website.", isCorrect: false }
      ],
      medium: [
        { text: "“Free video converter .exe download”", isCorrect: true },
        { text: "“Official software update via the vendor’s built-in updater”", isCorrect: false },
        { text: "“USB stick labeled ‘Company Photos 2024’ found in parking lot”", isCorrect: true },
        { text: "“Installer downloaded directly from the Microsoft Store”", isCorrect: false },
        { text: "“Enable macros to view this PowerPoint”", isCorrect: true },
        { text: "“Browser prompts to install extension from chrome.google.com”", isCorrect: false },
        { text: "“New Flash Player installer to watch videos”", isCorrect: true },
        { text: "“Automatic security patch from your OS update system”", isCorrect: false },
        { text: "“Torrent for latest movie includes .scr screensaver”", isCorrect: true },
        { text: "“Approved printer driver from manufacturer’s site”", isCorrect: false }
      ],
      hard: [
        { text: "“Your PC is infected—click here to fix it”", isCorrect: true },
        { text: "“Mobile app installed from official App Store”", isCorrect: false },
        { text: "“Keygen requires disabling antivirus”", isCorrect: true },
        { text: "“Firmware update via official manufacturer’s portal”", isCorrect: false },
        { text: "“Executable link on Dropbox from software@legit-vendor.com”", isCorrect: true },
        { text: "“CRM plugin installed via the company’s vetted marketplace”", isCorrect: false },
        { text: "“Chat app update from mirror with unverified SSL cert”", isCorrect: true },
        { text: "“Software installer signed and code-signed by vendor”", isCorrect: false },
        { text: "“Auto-run installer from old CD-ROM”", isCorrect: true },
        { text: "“Download decryptor only via verified incident-response team”", isCorrect: false }
      ]
    }
  },

  social: {
    name: 'Social Engineering',
    description: 'Social engineering manipulates people into divulging confidential information or granting access by preying on human trust and error rather than exploiting technical vulnerabilities.',
    indicators: [
      'Pretexting: posing as IT/helpdesk to request login codes.',
      'Tailgating: following someone through a secure door without authorization.',
      'Baiting: offering “free” USB drives or gifts that contain malware.',
      'Urgency/Panic: invoking stress—“I’m locked out, help me now!”',
      'Authority: claiming to be a senior executive or contractor.'
    ],
    bestPractices: [
      'Always verify identities—call back on a known number.',
      'Don’t share codes, passwords, or badges.',
      'Ask for official work orders or credentials for unexpected visitors.',
      'Follow “challenge–verify” protocols for any unusual request.',
      'Report suspicious interactions to security.'
    ],

        missions: {
      easy: {
        title: "Mission 1: Stranger at the Door",
        brief: "An unknown person claims to be IT support and asks for credentials. Run through the basic social engineering checks."
      },
      medium: {
        title: "Mission 2: Phony Helpdesk",
        brief: "A well-crafted email asks staff to divulge MFA codes. Catch the subtle cues before they comply."
      },
      hard: {
        title: "Mission 3: Insider Threat",
        brief: "Someone inside the company is probing for access. Use every countermeasure to verify identity under pressure."
      }
    },

          questions: {
            easy: [
              { text: "Hey, I'm in a really tough situation and need your help urgently. Can you lend me some money", isCorrect: true },
              { text: "Chat reminder: holiday schedule.", isCorrect: false },
              { text: "Hi, this is IT support. We've detected suspious activity on your account, and I need to verify some details.", isCorrect: true },
              { text: "Staff show badges and work orders.", isCorrect: false },
              { text: "Mtn Ghana is giving award to its cherished customers, enter your pin to claim", isCorrect: true },
              { text: "Lets meet at 7pm at the comference hall for an urgent issue.", isCorrect: false },
              { text: "Stranger offers USB drive in parking lot.", isCorrect: true },
              { text: "You have requested for change of password, if this is not from you kindly ignore", isCorrect: false },
              { text: "I have mistakely transfer money into your accounts. Enter your pin to reverse the transaction.", isCorrect: true },
              { text: "Dear sir, you are requested to enroll yourself into the companies database not later that 12pm. Visit the IT department.", isCorrect: false }
            ],
            medium: [
              { text: "“Helpdesk: read me your one-time login code”", isCorrect: true },
              { text: "“Colleague asks for help locating shared project files”", isCorrect: false },
              { text: "“Tailgating: ‘I forgot my badge’”", isCorrect: true },
              { text: "“Maintenance request scheduled via official work order”", isCorrect: false },
              { text: "“Teams: share your VPN password—IT needs it”", isCorrect: true },
              { text: "“IT invites you to a corporate-approved security training”", isCorrect: false },
              { text: "“Conference exhibitor: scan your badge for demo”", isCorrect: true },
              { text: "“Vendor on-site wearing full company ID and uniform”", isCorrect: false },
              { text: "“HR survey link asking for corporate credentials”", isCorrect: true },
              { text: "“Cafeteria kiosk collecting feedback via official intranet”", isCorrect: false }
            ],
            hard: [
              { text: "“Recruiter at lobby requests passport and banking info”", isCorrect: true },
              { text: "“Authorized photographer sends corporate-branded email”", isCorrect: false },
              { text: "“Text from security office: reply with your badge number”", isCorrect: true },
              { text: "“Supervisor requests timesheet via approved portal”", isCorrect: false },
              { text: "“New hire probing for network diagrams in break room”", isCorrect: true },
              { text: "“Building-access request submitted through facilities system”", isCorrect: false },
              { text: "“VoIP call from ‘CEO Office’ requesting building access code”", isCorrect: true },
              { text: "“Scheduled delivery receipt signed by authorized courier”", isCorrect: false },
              { text: "“Intern hands out forms asking for login details”", isCorrect: true },
              { text: "“Team lunch invites sent from verified HR email”", isCorrect: false }
            ]
          }
        }
      };

