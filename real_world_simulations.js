export const realWorldSimulations = [
  {
    "id": "scenario_1",
    "title": "Unusual Login Alert",
    "description": "Your account reports a login from a different country.",
    "options": [
      {
        "text": "Change your password immediately.",
        "isCorrect": true,
        "feedback": "Correct: Taking quick action secures your account."
      },
      {
        "text": "Ignore it, it's probably nothing.",
        "isCorrect": false,
        "feedback": "Incorrect: Ignoring it puts your data at risk."
      },
      {
        "text": "Forward the alert to your friends.",
        "isCorrect": false,
        "feedback": "Incorrect: Sharing security alerts inappropriately can spread panic or misinformation."
      }
    ],
    "level": "easy"
  },
  {
    "id": "scenario_2",
    "title": "Public Charging Station",
    "description": "You're about to plug your phone into a free USB station at the airport.",
    "options": [
      {
        "text": "Use a USB data blocker or your own adapter.",
        "isCorrect": true,
        "feedback": "Correct: This protects your device from potential malware."
      },
      {
        "text": "Go ahead and charge your phone.",
        "isCorrect": false,
        "feedback": "Incorrect: Public USB stations can be a risk for juice jacking."
      },
      {
        "text": "Ask a stranger nearby if it\u2019s safe.",
        "isCorrect": false,
        "feedback": "Incorrect: Others may not be aware of the risks either."
      }
    ],
    "level": "easy"
  },
  {
    "id": "scenario_3",
    "title": "Phishing Email Link",
    "description": "You receive an email asking you to verify your account details urgently.",
    "options": [
      {
        "text": "Report the email as phishing.",
        "isCorrect": true,
        "feedback": "Correct: Reporting it helps your security team protect others."
      },
      {
        "text": "Click the link and enter your details.",
        "isCorrect": false,
        "feedback": "Incorrect: This could expose sensitive information."
      },
      {
        "text": "Forward the email to a friend for their opinion.",
        "isCorrect": false,
        "feedback": "Incorrect: Forwarding may increase the risk of spreading the attack."
      }
    ],
    "level": "easy"
  },
  {
    "id": "scenario_4",
    "title": "Unexpected Software Update",
    "description": "A popup prompts you to install a system update from an unknown site.",
    "options": [
      {
        "text": "Check official settings for updates.",
        "isCorrect": true,
        "feedback": "Correct: Always update from official sources."
      },
      {
        "text": "Install the update immediately.",
        "isCorrect": false,
        "feedback": "Incorrect: Unverified updates can contain malware."
      },
      {
        "text": "Disable future updates.",
        "isCorrect": false,
        "feedback": "Incorrect: Turning off updates leaves you vulnerable."
      }
    ],
    "level": "easy"
  },
  {
    "id": "scenario_5",
    "title": "Lost USB Drive",
    "description": "You find an unmarked USB drive in the school computer lab.",
    "options": [
      {
        "text": "Hand it over to IT/security staff.",
        "isCorrect": true,
        "feedback": "Correct: They can inspect it safely."
      },
      {
        "text": "Plug it in to see what's inside.",
        "isCorrect": false,
        "feedback": "Incorrect: It might contain harmful code."
      },
      {
        "text": "Take it home for personal use.",
        "isCorrect": false,
        "feedback": "Incorrect: Using unknown devices can be dangerous."
      }
    ],
    "level": "easy"
  },
  {
    "id": "scenario_6",
    "title": "Fake Government Alert",
    "description": "You get a message saying you're under investigation.",
    "options": [
      {
        "text": "Click the link and follow the instructions.",
        "isCorrect": false,
        "feedback": "This can lead to phishing or identity theft."
      },
      {
        "text": "Search for the official agency's contact info and call them.",
        "isCorrect": true,
        "feedback": "Verifying through official sources is the safest step."
      },
      {
        "text": "Forward the message to all your contacts to warn them.",
        "isCorrect": false,
        "feedback": "Spreading unverified messages can cause panic and misinformation."
      }
    ],
    "level": "easy"
  },
  {
    "id": "scenario_7",
    "title": "Physical Media Scam",
    "description": "You receive a CD in the mail marked \"Urgent Software Update.\"",
    "options": [
      {
        "text": "Insert the CD to check what it contains.",
        "isCorrect": false,
        "feedback": "Never use unsolicited storage media\u2014this is a common attack method."
      },
      {
        "text": "Report it to your organization's security team.",
        "isCorrect": true,
        "feedback": "Proper protocol is to notify professionals for investigation."
      },
      {
        "text": "Keep the CD in your desk for later.",
        "isCorrect": false,
        "feedback": "Storing suspicious items risks unauthorized access or misuse."
      }
    ],
    "level": "easy"
  },
  {
    "id": "scenario_8",
    "title": "Unencrypted USB",
    "description": "You are asked to transfer company files using an unencrypted USB.",
    "options": [
      {
        "text": "Use the USB drive but encrypt the files manually.",
        "isCorrect": false,
        "feedback": "Partially safe, but ideally, only secure media should be used."
      },
      {
        "text": "Refuse and request a secure method for file transfer.",
        "isCorrect": true,
        "feedback": "Correct: Always insist on secure practices for sensitive data."
      },
      {
        "text": "Comply and send the files to avoid delays.",
        "isCorrect": false,
        "feedback": "Convenience should not override security protocols."
      }
    ],
    "level": "easy"
  },
  {
    "id": "scenario_9",
    "title": "Cloud File Share",
    "description": "You get a shared file link from an unknown sender.",
    "options": [
      {
        "text": "Open it in incognito mode.",
        "isCorrect": false,
        "feedback": "Incognito doesn't prevent malware or phishing attacks."
      },
      {
        "text": "Ignore the email and delete it.",
        "isCorrect": true,
        "feedback": "Best to avoid any interaction with suspicious content."
      },
      {
        "text": "Download the file and scan it with antivirus.",
        "isCorrect": false,
        "feedback": "Better than opening directly, but still risky."
      }
    ],
    "level": "easy"
  },
  {
    "id": "scenario_10",
    "title": "Insecure Website",
    "description": "You're about to submit your login info to a site without HTTPS.",
    "options": [
      {
        "text": "Check the address bar for a secure padlock symbol.",
        "isCorrect": true,
        "feedback": "Good practice before submitting sensitive info."
      },
      {
        "text": "Continue anyway since it looks like your usual site.",
        "isCorrect": false,
        "feedback": "Visual appearance can be faked\u2014never rely on that."
      },
      {
        "text": "Send the login info via email instead.",
        "isCorrect": false,
        "feedback": "Email is not a secure alternative for credential sharing."
      }
    ],
    "level": "easy"
  },
  {
    "id": "scenario_11",
    "title": "Wi-Fi Pineapple",
    "description": "You find a duplicate Wi-Fi network mimicking your company\u2019s name.",
    "options": [
      {
        "text": "Connect and quickly check your email.",
        "isCorrect": false,
        "feedback": "Fake networks can intercept sensitive data\u2014never trust public duplicates."
      },
      {
        "text": "Turn off Wi-Fi and notify your IT team immediately.",
        "isCorrect": true,
        "feedback": "Excellent action\u2014reporting helps prevent broader attacks."
      },
      {
        "text": "Ask people nearby if they\u2019re using it.",
        "isCorrect": false,
        "feedback": "Crowd validation isn\u2019t reliable for security."
      }
    ],
    "level": "easy"
  },
  {
    "id": "scenario_12",
    "title": "Job Offer Scam",
    "description": "You receive an unexpected job offer requesting personal information.",
    "options": [
      {
        "text": "Provide your details since the offer seems legit.",
        "isCorrect": false,
        "feedback": "A red flag\u2014never send personal info without verifying the source."
      },
      {
        "text": "Search the company's official website to confirm.",
        "isCorrect": true,
        "feedback": "Smart: Always verify through independent, official channels."
      },
      {
        "text": "Reply asking for a salary advance.",
        "isCorrect": false,
        "feedback": "This could deepen engagement in a scam."
      }
    ],
    "level": "easy"
  },
  {
    "id": "scenario_13",
    "title": "Fake Tech Support",
    "description": "You get a call claiming to be from Microsoft offering urgent support.",
    "options": [
      {
        "text": "Allow remote access to your computer.",
        "isCorrect": false,
        "feedback": "This is a trap\u2014never give remote access to unknown callers."
      },
      {
        "text": "Hang up and contact your IT department to report it.",
        "isCorrect": true,
        "feedback": "Best approach\u2014your internal team can investigate."
      },
      {
        "text": "Ask the caller to email you the steps.",
        "isCorrect": false,
        "feedback": "This may delay the attack, but it doesn\u2019t eliminate risk."
      }
    ],
    "level": "easy"
  },
  {
    "id": "scenario_14",
    "title": "CEO Fraud Email",
    "description": "You receive an urgent email from the \u201cCEO\u201d requesting a wire transfer.",
    "options": [
      {
        "text": "Call the CEO to confirm the request.",
        "isCorrect": true,
        "feedback": "Verifying via a trusted channel is critical for financial safety."
      },
      {
        "text": "Proceed quickly to show loyalty and speed.",
        "isCorrect": false,
        "feedback": "Impersonation scams exploit urgency\u2014never act without validation."
      },
      {
        "text": "Forward the email to your team without comment.",
        "isCorrect": false,
        "feedback": "Can spread confusion or fear\u2014better to report to security."
      }
    ],
    "level": "easy"
  },
  {
    "id": "scenario_15",
    "title": "Clone App Alert",
    "description": "A new mobile app appears that looks identical to your company's app.",
    "options": [
      {
        "text": "Download the app to compare features.",
        "isCorrect": false,
        "feedback": "Dangerous\u2014cloned apps often contain malware."
      },
      {
        "text": "Report the app to your IT/security and app store.",
        "isCorrect": true,
        "feedback": "Right move: reporting protects everyone."
      },
      {
        "text": "Leave a 1-star review to warn others.",
        "isCorrect": false,
        "feedback": "Helpful but insufficient\u2014reporting is more effective."
      }
    ],
    "level": "easy"
  },
  {
    "id": "scenario_16",
    "title": "IoT Device Default Login",
    "description": "Your company\u2019s new smart camera system is still using factory default credentials.",
    "options": [
      {
        "text": "Update the default username and password immediately.",
        "isCorrect": true,
        "feedback": "Excellent practice\u2014changing credentials is the first step to securing IoT devices."
      },
      {
        "text": "Leave it as is since it's only a camera.",
        "isCorrect": false,
        "feedback": "Even basic devices can be exploited to access your network."
      },
      {
        "text": "Disable the device until someone else handles it.",
        "isCorrect": false,
        "feedback": "Avoiding the issue delays risk mitigation."
      }
    ],
    "level": "easy"
  },
  {
    "id": "scenario_17",
    "title": "Online Quiz Scam",
    "description": "A social media quiz offers a reward for submitting your birthday, email, and address.",
    "options": [
      {
        "text": "Share limited information just to see the result.",
        "isCorrect": false,
        "feedback": "Attackers use even small details to build profiles for phishing."
      },
      {
        "text": "Avoid the quiz and report it as suspicious.",
        "isCorrect": true,
        "feedback": "Smart move\u2014reporting helps others avoid it too."
      },
      {
        "text": "Check if your friends participated first.",
        "isCorrect": false,
        "feedback": "Peer behavior doesn\u2019t guarantee safety."
      }
    ],
    "level": "easy"
  },
  {
    "id": "scenario_18",
    "title": "Smart Home Breach",
    "description": "Your smart speaker suddenly requests a firmware update during work hours.",
    "options": [
      {
        "text": "Apply the update directly from the device.",
        "isCorrect": false,
        "feedback": "Risky\u2014firmware should only be updated from the official manufacturer\u2019s website or app."
      },
      {
        "text": "Disable the speaker and check for official updates.",
        "isCorrect": true,
        "feedback": "Responsible action\u2014verify the legitimacy before proceeding."
      },
      {
        "text": "Ignore it; it\u2019s not work-related.",
        "isCorrect": false,
        "feedback": "Ignoring suspicious behavior from connected devices is unsafe."
      }
    ],
    "level": "medium"
  },
  {
    "id": "scenario_19",
    "title": "Backdoor Application",
    "description": "A colleague offers you a cracked version of expensive productivity software.",
    "options": [
      {
        "text": "Use it temporarily and plan to buy later.",
        "isCorrect": false,
        "feedback": "Cracked software often contains backdoors and malware."
      },
      {
        "text": "Decline and report the situation to IT.",
        "isCorrect": true,
        "feedback": "That\u2019s the right decision\u2014protects the company from legal and cyber risks."
      },
      {
        "text": "Thank them and install it privately.",
        "isCorrect": false,
        "feedback": "You\u2019re compromising security and accountability."
      }
    ],
    "level": "medium"
  },
  {
    "id": "scenario_20",
    "title": "Forgotten Password Email",
    "description": "You receive an unexpected email claiming your password was reset.",
    "options": [
      {
        "text": "Click the reset link to check.",
        "isCorrect": false,
        "feedback": "This could be a phishing trap\u2014never click unsolicited links."
      },
      {
        "text": "Visit the account directly via your browser and change the password.",
        "isCorrect": true,
        "feedback": "Best approach\u2014access sites directly and update credentials proactively."
      },
      {
        "text": "Mark it as spam and move on.",
        "isCorrect": false,
        "feedback": "Partially right\u2014but also consider monitoring the account for activity."
      }
    ],
    "level": "medium"
  },
  {
    "id": "scenario_21",
    "title": "Remote Desktop Link",
    "description": "You receive an email from an unknown sender containing an .rdp (Remote Desktop Protocol) file.",
    "options": [
      {
        "text": "Download and open the file to see who it is.",
        "isCorrect": false,
        "feedback": "Dangerous\u2014RDP files can connect you to malicious servers."
      },
      {
        "text": "Report the email as phishing to your IT department.",
        "isCorrect": true,
        "feedback": "Correct\u2014flagging suspicious attachments protects the organization."
      },
      {
        "text": "Reply asking for more information.",
        "isCorrect": false,
        "feedback": "Risky\u2014engaging could confirm your email is active to attackers."
      }
    ],
    "level": "medium"
  },
  {
    "id": "scenario_22",
    "title": "Shoulder Surfing",
    "description": "While withdrawing money, you notice someone closely observing you at the ATM.",
    "options": [
      {
        "text": "Shield your hand and change your PIN later.",
        "isCorrect": true,
        "feedback": "Good practice\u2014protects your credentials and lets you act afterward."
      },
      {
        "text": "Confront the person immediately.",
        "isCorrect": false,
        "feedback": "Not ideal\u2014could escalate the situation."
      },
      {
        "text": "Ignore it and continue.",
        "isCorrect": false,
        "feedback": "Never ignore suspicious physical behavior near sensitive inputs."
      }
    ],
    "level": "medium"
  },
  {
    "id": "scenario_23",
    "title": "Open Printer Access",
    "description": "Your office printer prints a document with unfamiliar content, and no one claims it.",
    "options": [
      {
        "text": "Throw it away and move on.",
        "isCorrect": false,
        "feedback": "That may destroy evidence of unauthorized access."
      },
      {
        "text": "Alert IT and provide the printed document.",
        "isCorrect": true,
        "feedback": "Smart\u2014IT can trace unauthorized print jobs through the network."
      },
      {
        "text": "Check who last used the printer and question them.",
        "isCorrect": false,
        "feedback": "Could help\u2014but IT tracking is more effective and appropriate."
      }
    ],
    "level": "medium"
  },
  {
    "id": "scenario_24",
    "title": "Suspicious Internal Survey",
    "description": "A message invites you to an internal survey using a shortened link like bit.ly/xyz123.",
    "options": [
      {
        "text": "Click the link\u2014it came from a company email.",
        "isCorrect": false,
        "feedback": "Even spoofed emails can look real. Shortened URLs hide true destinations."
      },
      {
        "text": "Ask your supervisor if the survey is legitimate.",
        "isCorrect": true,
        "feedback": "Smart\u2014verifying internal communications through reliable channels helps confirm authenticity."
      },
      {
        "text": "Ignore it and delete the message.",
        "isCorrect": false,
        "feedback": "Safer than clicking, but verifying and reporting is better."
      }
    ],
    "level": "medium"
  },
  {
    "id": "scenario_25",
    "title": "Supply Chain Email",
    "description": "You receive an email from a known vendor with new payment instructions.",
    "options": [
      {
        "text": "Follow the new instructions\u2014they\u2019re your vendor.",
        "isCorrect": false,
        "feedback": "Don\u2019t assume legitimacy\u2014email spoofing is common."
      },
      {
        "text": "Call the vendor using a known phone number to confirm.",
        "isCorrect": true,
        "feedback": "Best practice\u2014always verify payment changes via separate channels."
      },
      {
        "text": "Forward the email to finance for immediate payment.",
        "isCorrect": false,
        "feedback": "Risky\u2014finance may act without verifying."
      }
    ],
    "level": "medium"
  },
  {
    "id": "scenario_26",
    "title": "Survey Reward",
    "description": "You are offered a \u20b5100 gift card for completing a short survey requiring personal info.",
    "options": [
      {
        "text": "Complete the survey quickly to claim the reward.",
        "isCorrect": false,
        "feedback": "Dangerous\u2014these are often phishing traps for identity theft."
      },
      {
        "text": "Check the organization\u2019s official website to confirm.",
        "isCorrect": true,
        "feedback": "Correct\u2014verifying legitimacy through official channels is safe practice."
      },
      {
        "text": "Post the link in a WhatsApp group to ask others.",
        "isCorrect": false,
        "feedback": "Risky\u2014this spreads potentially malicious links to others."
      }
    ],
    "level": "medium"
  },
  {
    "id": "scenario_27",
    "title": "VPN Disabled",
    "description": "You notice that your company VPN disconnected while you were working remotely.",
    "options": [
      {
        "text": "Reconnect immediately and report the issue.",
        "isCorrect": true,
        "feedback": "Right\u2014ensures continued encryption and accountability."
      },
      {
        "text": "Continue working offline until someone else notices.",
        "isCorrect": false,
        "feedback": "Unsafe\u2014your connection may be exposed to interception."
      },
      {
        "text": "Use your personal VPN app instead.",
        "isCorrect": false,
        "feedback": "Not ideal\u2014company VPNs include monitoring and access controls."
      }
    ],
    "level": "medium"
  },
  {
    "id": "scenario_28",
    "title": "Oversharing on LinkedIn",
    "description": "A colleague's profile publicly lists confidential tools and systems used at work.",
    "options": [
      {
        "text": "Share the post\u2014it shows your team is advanced.",
        "isCorrect": false,
        "feedback": "Dangerous\u2014could aid attackers in planning targeted attacks."
      },
      {
        "text": "Gently advise your colleague to review the content.",
        "isCorrect": true,
        "feedback": "Smart\u2014encouraging caution protects the whole team."
      },
      {
        "text": "Report the post to LinkedIn as spam.",
        "isCorrect": false,
        "feedback": "Misguided\u2014internal guidance is a better first step."
      }
    ],
    "level": "medium"
  },
  {
    "id": "scenario_29",
    "title": "Credential Stuffing",
    "description": "You receive an alert about login attempts to a service where you reused your password.",
    "options": [
      {
        "text": "Immediately change passwords and enable MFA.",
        "isCorrect": true,
        "feedback": "Correct\u2014mitigates the risk across all accounts."
      },
      {
        "text": "Ignore it since the attempt failed.",
        "isCorrect": false,
        "feedback": "Unwise\u2014proactive steps are necessary to prevent compromise."
      },
      {
        "text": "Deactivate your account with that service.",
        "isCorrect": false,
        "feedback": "Only useful after securing all accounts using the same password."
      }
    ],
    "level": "medium"
  },
  {
    "id": "scenario_30",
    "title": "Unexpected MFA Prompt",
    "description": "You get a 2FA code notification, but you weren\u2019t logging in.",
    "options": [
      {
        "text": "Accept the code in case it's an app syncing.",
        "isCorrect": false,
        "feedback": "Dangerous\u2014someone might be trying to breach your account."
      },
      {
        "text": "Deny the prompt and change your password.",
        "isCorrect": true,
        "feedback": "Right move\u2014this blocks the attacker and secures your access."
      },
      {
        "text": "Wait to see if it happens again.",
        "isCorrect": false,
        "feedback": "Risky\u2014delay gives attackers more opportunity."
      }
    ],
    "level": "medium"
  },
  {
    "id": "scenario_31",
    "title": "Rogue USB Cable",
    "description": "You find a USB charging cable in a public place labeled \u201cFree \u2013 Fast Charging.\u201d",
    "options": [
      {
        "text": "Use it to charge your phone\u2014it looks new.",
        "isCorrect": false,
        "feedback": "Risky\u2014malicious cables can deliver malware just like infected USBs."
      },
      {
        "text": "Take it to the security office for inspection.",
        "isCorrect": true,
        "feedback": "Best action\u2014let security handle potentially harmful items."
      },
      {
        "text": "Leave it there\u2014it\u2019s not your concern.",
        "isCorrect": null,
        "feedback": "Passive\u2014someone else might fall for the trap."
      }
    ],
    "level": "medium"
  },
  {
    "id": "scenario_32",
    "title": "Smartwatch Breach",
    "description": "Your smartwatch prompts you to log in with your corporate email to sync messages.",
    "options": [
      {
        "text": "Enter credentials to activate notifications.",
        "isCorrect": false,
        "feedback": "Unsafe\u2014unsanctioned apps could capture sensitive data."
      },
      {
        "text": "Confirm with your IT department before proceeding.",
        "isCorrect": true,
        "feedback": "Smart\u2014IT can verify if it's supported or not."
      },
      {
        "text": "Disconnect the watch from your phone.",
        "isCorrect": null,
        "feedback": "Safe for now, but doesn\u2019t address the root concern."
      }
    ],
    "level": "medium"
  },
  {
    "id": "scenario_33",
    "title": "Unusual Antivirus Prompt",
    "description": "Your antivirus asks for camera and microphone access.",
    "options": [
      {
        "text": "Grant access\u2014antivirus apps are always safe.",
        "isCorrect": false,
        "feedback": "False assumption\u2014malware often mimics legitimate software."
      },
      {
        "text": "Double-check the source and update from the official site.",
        "isCorrect": true,
        "feedback": "Right\u2014updates should only come from trusted sources."
      },
      {
        "text": "Uninstall the antivirus app immediately.",
        "isCorrect": null,
        "feedback": "May be premature\u2014verify first before removing essential tools."
      }
    ],
    "level": "medium"
  },
  {
    "id": "scenario_34",
    "title": "Hotel Wi-Fi Landing Page",
    "description": "You\u2019re prompted to install a file to access free hotel Wi-Fi.",
    "options": [
      {
        "text": "Install it\u2014hotels often require configuration.",
        "isCorrect": false,
        "feedback": "Dangerous\u2014malware is often disguised as setup files."
      },
      {
        "text": "Use your mobile hotspot instead.",
        "isCorrect": true,
        "feedback": "Best choice\u2014more secure than using untrusted networks."
      },
      {
        "text": "Ignore and ask hotel staff to confirm the process.",
        "isCorrect": null,
        "feedback": "Good initiative\u2014verifying through staff helps avoid traps."
      }
    ],
    "level": "medium"
  },
  {
    "id": "scenario_35",
    "title": "Social Media Overshare",
    "description": "A friend posts a selfie from work with their ID badge visible.",
    "options": [
      {
        "text": "Comment with \u201cNice badge!\u201d to tease.",
        "isCorrect": false,
        "feedback": "Encouraging unsafe habits could normalize risky behavior."
      },
      {
        "text": "Privately message them to crop the badge out.",
        "isCorrect": true,
        "feedback": "Thoughtful\u2014maintains security and preserves privacy."
      },
      {
        "text": "Report the image as a security violation.",
        "isCorrect": null,
        "feedback": "Escalation might be too harsh\u2014try direct conversation first."
      }
    ],
    "level": "hard"
  },
  {
    "id": "scenario_36",
    "title": "In-person Badge Swap",
    "description": "A coworker asks to borrow your office ID badge \u201cjust for today\u201d to access a restricted area.",
    "options": [
      {
        "text": "Lend it\u2014it\u2019s just for a short time.",
        "isCorrect": false,
        "feedback": "\u274c Never share credentials or ID\u2014this violates basic security protocols."
      },
      {
        "text": "Politely decline and suggest they request temporary access from security.",
        "isCorrect": true,
        "feedback": "\u2705 Correct\u2014this ensures proper procedures are followed."
      },
      {
        "text": "Escort them yourself and vouch for them.",
        "isCorrect": false,
        "feedback": "\u26a0\ufe0f Helpful but risky\u2014you still assume responsibility for unauthorized access."
      }
    ],
    "level": "hard"
  },
  {
    "id": "scenario_37",
    "title": "Job Interview Malware",
    "description": "A company sends you a file attachment labeled \u201cInterview Questions\u201d in .exe format.",
    "options": [
      {
        "text": "Open it immediately to prepare.",
        "isCorrect": false,
        "feedback": "\u274c Dangerous\u2014.exe files from unknown sources are likely malware."
      },
      {
        "text": "Contact the company to request a PDF or link to a secure portal.",
        "isCorrect": true,
        "feedback": "\u2705 Good move\u2014verifying reduces the risk of malware."
      },
      {
        "text": "Upload the file to an online virus scanner.",
        "isCorrect": false,
        "feedback": "\u26a0\ufe0f Better than opening, but not completely safe or foolproof."
      }
    ],
    "level": "hard"
  },
  {
    "id": "scenario_38",
    "title": "Security Badge Policy",
    "description": "A coworker forgot their badge and asks to use yours to get inside the office.",
    "options": [
      {
        "text": "Let them use it quickly and return it.",
        "isCorrect": false,
        "feedback": "\u274c Unsafe\u2014access control systems must track individual entry."
      },
      {
        "text": "Direct them to reception to request temporary access.",
        "isCorrect": true,
        "feedback": "\u2705 Best practice\u2014maintains security accountability."
      },
      {
        "text": "Swipe them in yourself and monitor them.",
        "isCorrect": false,
        "feedback": "\u26a0\ufe0f While helpful, it bypasses established protocols."
      }
    ],
    "level": "hard"
  },
  {
    "id": "scenario_39",
    "title": "Suspicious Invoice",
    "description": "You receive an invoice for a product you never purchased.",
    "options": [
      {
        "text": "Click the \u201cReview Invoice\u201d link to check the details.",
        "isCorrect": false,
        "feedback": "\u274c Classic phishing tactic\u2014clicking could trigger malware or credential theft."
      },
      {
        "text": "Report the email to your IT/security team.",
        "isCorrect": true,
        "feedback": "\u2705 Correct\u2014always escalate suspicious financial emails."
      },
      {
        "text": "Delete it and forget about it.",
        "isCorrect": false,
        "feedback": "\u26a0\ufe0f Could be safe, but reporting helps protect others."
      }
    ],
    "level": "hard"
  },
  {
    "id": "scenario_40",
    "title": "Voice Assistant Leak",
    "description": "Your smart speaker accidentally records a private meeting.",
    "options": [
      {
        "text": "Disable voice history and erase the recording.",
        "isCorrect": true,
        "feedback": "\u2705 Smart\u2014reduces long-term risk of data misuse."
      },
      {
        "text": "Continue as usual\u2014it was probably harmless.",
        "isCorrect": false,
        "feedback": "\u274c Wrong\u2014this normalizes risk and sets a bad precedent."
      },
      {
        "text": "Unplug the speaker during sensitive meetings in the future.",
        "isCorrect": false,
        "feedback": "\u26a0\ufe0f Good preventive measure, though reactive in this case."
      }
    ],
    "level": "hard"
  },
  {
    "id": "scenario_41",
    "title": "Dumpster Diving",
    "description": "You spot someone digging through your office\u2019s external trash bin late in the evening.",
    "options": [
      {
        "text": "Approach the person and question them directly.",
        "isCorrect": false,
        "feedback": "\u26a0\ufe0f Risky\u2014confrontation could escalate; not recommended unless trained."
      },
      {
        "text": "Inform building security or your company\u2019s physical security team.",
        "isCorrect": true,
        "feedback": "\u2705 Correct\u2014reporting allows trained personnel to respond appropriately."
      },
      {
        "text": "Ignore them; it's probably just someone looking for recyclables.",
        "isCorrect": false,
        "feedback": "\u274c Wrong\u2014unauthorized access to discarded documents can lead to data breaches."
      }
    ],
    "level": "hard"
  },
  {
    "id": "scenario_42",
    "title": "Expired SSL Certificate",
    "description": "You attempt to access your company portal and your browser warns of an expired SSL certificate.",
    "options": [
      {
        "text": "Click \u201cProceed Anyway\u201d to access the portal quickly.",
        "isCorrect": false,
        "feedback": "\u274c Dangerous\u2014your connection may be exposed to man-in-the-middle attacks."
      },
      {
        "text": "Close the page and report the issue to your IT department.",
        "isCorrect": true,
        "feedback": "\u2705 Best response\u2014stopping access and reporting ensures protection for all."
      },
      {
        "text": "Try opening the link on a different browser or device.",
        "isCorrect": false,
        "feedback": "\u26a0\ufe0f Not helpful\u2014SSL issues are server-side, not device-specific."
      }
    ],
    "level": "hard"
  },
  {
    "id": "scenario_43",
    "title": "Password Reuse",
    "description": "You're prompted to create a password for a new system and consider using your email password.",
    "options": [
      {
        "text": "Use your existing email password for convenience.",
        "isCorrect": false,
        "feedback": "\u274c Bad practice\u2014password reuse increases exposure in the event of breaches."
      },
      {
        "text": "Create a new strong password using a password manager.",
        "isCorrect": true,
        "feedback": "\u2705 Excellent\u2014this ensures both security and convenience."
      },
      {
        "text": "Add a number to the end of your current password.",
        "isCorrect": false,
        "feedback": "\u26a0\ufe0f Slightly better but still weak\u2014patterns are easily guessed."
      }
    ],
    "level": "hard"
  },
  {
    "id": "scenario_44",
    "title": "Locked Computer Policy",
    "description": "You step away from your desk for a few minutes without locking your screen.",
    "options": [
      {
        "text": "Leave it\u2014no one else is around.",
        "isCorrect": false,
        "feedback": "\u274c Wrong\u2014anyone could access your sensitive data while you're away."
      },
      {
        "text": "Lock your screen every time you leave your station.",
        "isCorrect": true,
        "feedback": "\u2705 Correct\u2014this is basic cybersecurity hygiene."
      },
      {
        "text": "Place a sticky note reminding yourself to lock it next time.",
        "isCorrect": false,
        "feedback": "\u26a0\ufe0f A decent reminder, but real protection comes from consistent action."
      }
    ],
    "level": "hard"
  },
  {
    "id": "scenario_45",
    "title": "Unverified App",
    "description": "You discover a new productivity app but it\u2019s not on any official app store.",
    "options": [
      {
        "text": "Install it anyway\u2014it looks useful.",
        "isCorrect": false,
        "feedback": "\u274c Very risky\u2014unverified apps can contain spyware or malware."
      },
      {
        "text": "Research the developer and read third-party reviews before deciding.",
        "isCorrect": false,
        "feedback": "\u26a0\ufe0f Better, but reviews can be faked\u2014still a gamble."
      },
      {
        "text": "Avoid installation unless it's available through a trusted app store.",
        "isCorrect": true,
        "feedback": "\u2705 Best approach\u2014stick to vetted platforms."
      }
    ],
    "level": "hard"
  },
  {
    "id": "scenario_46",
    "title": "Auto-connect Wi-Fi",
    "description": "Your phone automatically connects to an open public Wi-Fi network at a caf\u00e9.",
    "options": [
      {
        "text": "Disable auto-connect and disconnect immediately.",
        "isCorrect": true,
        "feedback": "Correct\u2014open networks are often unsafe and should be avoided unless verified."
      },
      {
        "text": "Continue browsing since it\u2019s a well-known caf\u00e9.",
        "isCorrect": false,
        "feedback": "Unsafe\u2014public networks can be spoofed or monitored by attackers."
      },
      {
        "text": "Use the open Wi-Fi only to check social media.",
        "isCorrect": false,
        "feedback": "Risky\u2014even seemingly harmless activities can leak data on insecure networks."
      }
    ],
    "level": "hard"
  },
  {
    "id": "scenario_47",
    "title": "QR Code Trap",
    "description": "You scan a QR code on a poster offering \u201cFree Wi-Fi Access.\u201d",
    "options": [
      {
        "text": "Check the URL first before visiting the site.",
        "isCorrect": true,
        "feedback": "Good\u2014always verify where a QR code is directing you before interacting."
      },
      {
        "text": "Proceed if it loads a login page similar to known ones.",
        "isCorrect": false,
        "feedback": "Dangerous\u2014phishing pages often mimic legitimate ones."
      },
      {
        "text": "Immediately share the QR code with others if it works for you.",
        "isCorrect": false,
        "feedback": "Risky\u2014spreading potentially malicious links can escalate the threat."
      }
    ],
    "level": "hard"
  },
  {
    "id": "scenario_48",
    "title": "Public Workstation",
    "description": "You use a shared public computer at a hotel to check your corporate email.",
    "options": [
      {
        "text": "Use a private browser session and logout afterward.",
        "isCorrect": false,
        "feedback": "Better than nothing, but not ideal\u2014data could still be captured."
      },
      {
        "text": "Avoid using public computers for any sensitive access.",
        "isCorrect": true,
        "feedback": "Correct\u2014public systems are prone to keyloggers and spyware."
      },
      {
        "text": "Print your password from a saved USB stick for convenience.",
        "isCorrect": false,
        "feedback": "Very risky\u2014USBs can introduce malware, and printing passwords is insecure."
      }
    ],
    "level": "hard"
  },
  {
    "id": "scenario_49",
    "title": "Tailgating",
    "description": "A stranger follows you into your office building right as you badge in.",
    "options": [
      {
        "text": "Hold the door open as a polite gesture.",
        "isCorrect": false,
        "feedback": "Unsafe\u2014this allows potential intruders unauthorized access."
      },
      {
        "text": "Politely ask for their ID badge before allowing them in.",
        "isCorrect": true,
        "feedback": "Right\u2014verifying access credentials helps maintain physical security."
      },
      {
        "text": "Report them anonymously after they've entered.",
        "isCorrect": false,
        "feedback": "Better than nothing, but too late to prevent potential harm."
      }
    ],
    "level": "hard"
  },
  {
    "id": "scenario_50",
    "title": "Suspicious Pop-Up",
    "description": "A sudden pop-up appears saying your device is infected and needs immediate scanning.",
    "options": [
      {
        "text": "Click the pop-up to install the recommended antivirus.",
        "isCorrect": false,
        "feedback": "Classic trap\u2014these are often scams that install malware."
      },
      {
        "text": "Close the browser and run your trusted security software.",
        "isCorrect": true,
        "feedback": "Correct\u2014use legitimate tools already installed on your system."
      },
      {
        "text": "Take a screenshot and post it online to ask others for help.",
        "isCorrect": false,
        "feedback": "Risky\u2014could unintentionally share sensitive screen details."
      }
    ],
    "level": "hard"
  }
];