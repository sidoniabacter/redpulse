import { ref } from "vue";

// Suport bilingv (română implicit, engleză opțional) partajat de fiecare
// vizualizare. Traducerile stau într-un singur dicționar plat, cu chei
// punctate ("form.email"), limba aleasă este salvată în localStorage, iar
// vizualizările apelează useLanguage() pentru limba reactivă plus funcția
// ajutătoare t().

const LANGUAGE_STORAGE_KEY = "redpulse_language";
const SUPPORTED_LANGUAGES = ["ro", "en"];

// Limbă reactivă la nivel de modul: partajată de toate vizualizările
// montate, ca schimbarea limbii pe orice pagină să reafișeze fiecare
// vizualizare deschisă.
const currentLanguage = ref(getLanguage());

// Toate șirurile din interfață, câte un obiect pentru fiecare limbă
// suportată. Cheile sunt grupate pe prefix (title., landing., form.,
// dashboard., status.); substituțiile {name} sunt completate de
// translate(). O cheie lipsă este o eroare și aruncă excepție.
const messages = {
  en: {
    "title.landing": "RedPulse | Give blood. Give life.",
    "title.login": "Login | RedPulse",
    "title.adminLogin": "Admin login | RedPulse",
    "title.home": "Welcome | RedPulse",
    "title.adminHome": "Admin dashboard | RedPulse",
    "title.signup": "Create an account | RedPulse",
    "title.signupSuccess": "Account created | RedPulse",
    "title.recovery": "Reset password | RedPulse",
    "title.recoverySent": "Link sent | RedPulse",
    "title.createRequest": "Create a request | RedPulse",
    "title.notifications": "Notifications | RedPulse",
    "title.bloodGroup": "Blood group | RedPulse",
    "title.profile": "Profile | RedPulse",
    "language.label": "Select language",
    "brand.home": "RedPulse home",
    "landing.adminSignIn": "Admin sign in",
    "landing.eyebrow": "Give blood. Give life.",
    "landing.title": "Every drop can make a difference.",
    "landing.intro":
      "Choose how you would like to connect with the RedPulse community.",
    "landing.navLabel": "Choose how to sign in",
    "landing.donor": "Donor",
    "landing.donorDescription": "Help patients by giving blood when you can.",
    "landing.continueDonor": "Continue as a donor",
    "landing.patient": "Patient",
    "landing.patientDescription":
      "Find support from generous blood donors.",
    "landing.continuePatient": "Continue as a patient",
    "landing.relative": "Relative",
    "landing.relativeDescription":
      "Support a patient and help coordinate their request.",
    "landing.continueRelative": "Continue as a relative",
    "landing.footerBrand": "RedPulse · Making every donation count",
    "common.footerNote": "Together, we can help save lives.",
    "common.welcomeNote": "Together, we can help save lives.",
    "common.copyright": "RedPulse · Making every donation count",
    "common.demoNotice":
      "Demo prototype only. Sign-in is simulated in this browser; no credentials are sent to a server. Do not enter a real password.",
    "form.email": "E-mail address",
    "form.emailPlaceholder": "you@example.com",
    "form.password": "Password",
    "form.passwordPlaceholder": "Enter your password",
    "form.showPassword": "Show password",
    "form.hidePassword": "Hide password",
    "form.signingInAs": "Signing in as: {email}",
    "form.longPassword": "Long password",
    "form.shortPassword": "Short password",
    "form.forgotPassword": "Forgot your password?",
    "form.login": "Login",
    "form.loginRole": "Login role",
    "form.roleLabel": "I am logging in as",
    "form.signInAdmin": "Sign in as admin",
    "form.noAccount": "Don't have an account? Sign up",
    "form.hasAccount": "Already have an account? Sign in",
    "form.returnLogin": "Return to login",
    "form.returnPublicLogin": "Return to public login",
    "form.demoToggle": "Show demo account",
    "form.hideDemoToggle": "Hide demo account",
    "form.adminDemoToggle": "Show demo admin account",
    "form.hideAdminDemoToggle": "Hide demo admin account",
    "form.demoAccounts": "Demo accounts",
    "form.demoAdminAccount": "Demo admin account",
    "form.demoAccountDetails": "Demo account details",
    "form.demoAdminDetails": "Demo admin account details",
    "form.demoDonator": "Donor:",
    "form.demoPacient": "Patient:",
    "form.demoApartinator": "Relative:",
    "form.demoPassword": "Password for all:",
    "form.demoEmail": "E-mail:",
    "form.prototypeNote":
      "This prototype checks credentials in your browser only.",
    "form.emailMissing": "Please enter your e-mail address.",
    "form.emailInvalid":
      "Enter a valid e-mail address, such as name@example.com.",
    "form.passwordMissing": "Please enter your password.",
    "form.credentialsInvalid":
      "The e-mail address or password is incorrect.",
    "common.signedInRole": "Signed in role",
    "role.donator": "Donor",
    "role.pacient": "Patient",
    "role.apartinator": "Relative",
    "role.admin": "Administrator",
    "login.welcomeEyebrow": "Give blood. Give life.",
    "login.welcomeTitle": "Every drop can make a difference.",
    "login.welcomeDescription":
      "Sign in to stay connected with your community and the lives your generosity can touch.",
    "login.cardEyebrow": "Welcome back",
    "login.cardTitle": "Sign in to your account",
    "login.cardDescription": "Enter your details to continue.",
    "login.adminDemoLink": "Sign in as admin",
    "signup.welcomeEyebrow": "Give blood. Give life.",
    "signup.welcomeTitle": "A safer way to support patients.",
    "signup.welcomeDescription":
      "We connect donors with people who need support.",
    "signup.cardEyebrow": "Welcome",
    "signup.cardTitle": "Create an account",
    "signup.cardDescription": "Choose the role that suits you.",
    "signup.roleLabel": "Account type",
    "signup.fullName": "Full name",
    "signup.namePlaceholder": "Your name",
    "signup.email": "E-mail address",
    "signup.emailPlaceholder": "name@example.com",
    "signup.password": "Password",
    "signup.passwordPlaceholder": "Choose a password",
    "signup.terms": "I accept the terms and privacy policy",
    "signup.submit": "Create account",
    "signup.loginLink": "Already have an account? Sign in",
    "signupSuccess.cardEyebrow": "Welcome",
    "signupSuccess.cardTitle": "Account created",
    "signupSuccess.cardDescription": "Welcome to the RedPulse community.",
    "signupSuccess.createdFor": "Account created for {email}",
    "signupSuccess.nextStep":
      "Sign in with the e-mail and password you chose.",
    "signupSuccess.loginLink": "Go to sign in",
    "recovery.cardEyebrow": "Welcome",
    "recovery.cardTitle": "Reset your password",
    "recovery.cardDescription": "Get a secure link.",
    "recovery.email": "E-mail address",
    "recovery.emailPlaceholder": "name@example.com",
    "recovery.note":
      "You will receive a link if the address is associated with an account.",
    "recovery.submit": "Send reset link",
    "recovery.back": "Back to sign in",
    "recoverySent.cardDescription": "The link has been sent.",
    "recoverySent.confirmation": "Link sent to {email}",
    "recoverySent.nextStep":
      "Open your e-mail and follow the link. It expires in 30 minutes.",
    "admin.welcomeEyebrow": "Staff area",
    "admin.welcomeTitle": "Sign in to the staff area.",
    "admin.welcomeDescription":
      "This page is for RedPulse administrators. Donors and patients use the public login page.",
    "admin.cardEyebrow": "Admin sign in",
    "admin.cardTitle": "Sign in as administrator",
    "admin.cardDescription": "Enter your staff details to continue.",
    "admin.publicLoginLink": "Not staff? Donor login",
    "adminHome.title": "Admin dashboard",
    "adminHome.subtitle": "Monitoring and management · demo data.",
    "adminHome.summaryLabel": "Request summary",
    "adminHome.activeRequests": "Active requests",
    "adminHome.matched": "Matched",
    "adminHome.closed": "Closed",
    "adminHome.total": "Total requests",
    "adminHome.recentTitle": "Recent requests",
    "adminHome.recentDescription":
      "Review the latest statuses and submitted details.",
    "adminHome.recentEmpty": "No requests yet.",
    "adminHome.openRequests": "Open request list",
    "adminHome.activityTitle": "Activity",
    "adminHome.activityDescription": "Latest platform events.",
    "adminHome.activityOpen": "{count} open requests right now",
    "adminHome.activityMatched":
      "{count} matched requests await confirmation",
    "adminHome.privacyNote":
      "Health data is visible only to authorized staff.",
    "adminRequests.pageTitle": "Manage requests | RedPulse",
    "adminRequests.title": "Manage requests",
    "adminRequests.subtitle":
      "Review and update blood requests in the demo data.",
    "adminRequests.filterLabel": "Filter by status",
    "adminRequests.allStatuses": "All",
    "adminRequests.counter": "Showing {shown} of {total} requests",
    "adminRequests.patient": "Patient",
    "adminRequests.group": "Group",
    "adminRequests.hospital": "Hospital",
    "adminRequests.status": "Status",
    "adminRequests.actions": "Actions",
    "adminRequests.close": "Close",
    "adminRequests.delete": "Delete",
    "adminRequests.empty": "No requests match the filter.",
    "adminRequests.closeConfirmTitle": "Close request {code}?",
    "adminRequests.closeConfirmDetail":
      "The {group} request from {city} will appear as Closed.",
    "adminRequests.closeConfirmDonors":
      "Donors will no longer see it in their matches.",
    "adminRequests.closeConfirmPatient":
      "The patient receives a notification with the decision.",
    "adminRequests.closeConfirmCancel": "Cancel",
    "adminRequests.closeConfirmApply": "Close request",
    "adminUsers.pageTitle": "Manage users | RedPulse",
    "adminUsers.title": "Manage users",
    "adminUsers.subtitle":
      "Demo accounts · the actions panel is open for one account at a time.",
    "adminUsers.searchLabel": "Search users",
    "adminUsers.searchPlaceholder": "Name or e-mail",
    "adminUsers.roleLabel": "Role",
    "adminUsers.allRoles": "All roles",
    "adminUsers.idColumn": "ID",
    "adminUsers.userColumn": "User",
    "adminUsers.roleColumn": "Role",
    "adminUsers.actions": "Actions",
    "adminUsers.openActions": "Actions",
    "adminUsers.accountState": "Account: {state}",
    "adminUsers.changeRole": "Change role",
    "adminUsers.suspendAccount": "Suspend account",
    "adminUsers.deleteAccount": "Delete account",
    "adminUsers.deleteConfirmTitle": "Delete account {id}?",
    "adminUsers.deleteConfirmNote":
      "The action notifies the user and is final.",
    "adminUsers.deleteApply": "Delete",
    "adminUsers.deleteCancel": "Cancel",
    "adminUsers.deletedNote": "Account {id} was removed from this demo list.",
    "adminUsers.empty": "No users match the filter.",
    "adminUsers.total": "{total} demo accounts",
    "adminCompat.pageTitle": "Blood group compatibility | RedPulse",
    "adminCompat.title": "Blood group compatibility",
    "adminCompat.subtitle": "Who can donate to whom · demo data.",
    "adminCompat.matrixCaption": "Donor (rows) / Recipient (columns)",
    "adminCompat.donorHeader": "Donor (rows)",
    "adminCompat.recipientHeader": "Recipient (columns)",
    "adminCompat.canDonate": "Checkmark = can donate to",
    "adminCompat.axesNote":
      "Row = donor · Column = recipient",
    "adminCompat.selected": "Selected group: {group}",
    "adminCompat.clearSelection": "Clear selection",
    "adminCompat.selectedLabel": "SELECTED GROUP",
    "adminCompat.canDonateLabel": "Can donate to",
    "adminCompat.canReceiveLabel": "Can receive from",
    "adminCompat.eligibilityNote":
      "Final eligibility is confirmed at the donation center.",
    "home.welcomeEyebrow": "Thank you for being here",
    "home.welcomeTitle": "Your generosity can change a life.",
    "home.welcomeDescription":
      "You are signed in to RedPulse. Every donation brings hope a little closer.",
    "home.cardEyebrow": "Login complete",
    "home.cardTitle": "Welcome to RedPulse",
    "home.cardDescription":
      "This is a prototype home page. No account or session data is stored.",
    "home.signedIn": "Signed in as:",
    "dashboard.search": "Search requests, centers or people...",
    "dashboard.help": "Help",
    "dashboard.navLabel": "Dashboard navigation",
    "dashboard.home": "Home",
    "dashboard.adminHome": "Dashboard",
    "dashboard.requests": "Requests",
    "dashboard.users": "Users",
    "dashboard.bloodGroups": "Blood Groups",
    "dashboard.centers": "Centers",
    "dashboard.notifications": "Notifications",
    "dashboard.profile": "Profile",
    "dashboard.myAccount": "My account",
    "dashboard.logout": "Sign out",
    "dashboard.donorHomeEyebrow": "Your donor dashboard",
    "dashboard.donorHomeTitle": "Your next donation starts here",
    "dashboard.donorHomeIntro":
      "Explore nearby blood requests and take the next step when you are ready.",
    "dashboard.browseRequests": "Browse matched requests",
    "dashboard.openRequests": "Open requests",
    "dashboard.openRequestsHint":
      "Demo requests currently available to review.",
    "dashboard.donorHomeNextStep": "A simple next step",
    "dashboard.donorHomeSafety":
      "Review a request, then confirm your eligibility with medical staff.",
    "dashboard.nearestCenter": "Nearby donation center",
    "dashboard.patientHomeTitle": "Your request, at a glance",
    "dashboard.relativeHomeTitle": "The patient's request, at a glance",
    "dashboard.patientHomeIntro":
      "Track request progress, donor interest, and the next step from one place.",
    "dashboard.relativeHomeIntro":
      "Follow the patient's request, updates, and next steps in one place.",
    "dashboard.homeRequestLabel": "Request overview",
    "dashboard.viewMyRequest": "View my request",
    "dashboard.donorTitle": "Matched requests for you",
    "dashboard.donorSubtitle":
      "Suggested matches · final eligibility is confirmed at the donation center.",
    "dashboard.patientTitle": "My request",
    "dashboard.patientSubtitle":
      "Follow its progress and donor responses.",
    "dashboard.group": "Blood group",
    "dashboard.distance": "Distance",
    "dashboard.allGroups": "All groups",
    "dashboard.anyDistance": "Any distance",
    "dashboard.applyFilters": "Apply filters",
    "dashboard.newRequests": "{count} new requests",
    "dashboard.requestFor": "Blood request {group}",
    "dashboard.distanceKm": "Within {distance} km",
    "dashboard.city": "Cluj-Napoca",
    "dashboard.patient": "Patient",
    "dashboard.unitsNeeded": "{count} units needed",
    "dashboard.preliminaryMatch":
      "Preliminary match — final checks happen at the center.",
    "dashboard.seeRequest": "View request",
    "dashboard.urgent": "Urgent",
    "dashboard.nearbyCenters": "Nearby centers",
    "dashboard.chooseCenter": "Choose a center for details and hours.",
    "dashboard.approxMap": "Map · approximate location",
    "dashboard.centerDistance": "Regional Center · 3.2 km",
    "dashboard.viewCenters": "View all centers",
    "dashboard.secondCenter": "Municipal Center · 8 km",
    "dashboard.noMatches": "No requests match these filters.",
    "dashboard.requestActive": "Active request · {group}",
    "dashboard.createdToday": "Cluj-Napoca · created today",
    "dashboard.waiting": "Waiting",
    "dashboard.progress": "Request progress",
    "dashboard.published": "Published",
    "dashboard.seenBy": "Seen by {count} donors",
    "dashboard.responses": "Responses",
    "dashboard.editRequest": "Edit request",
    "dashboard.closeRequest": "Close request",
    "dashboard.recentActivity": "Recent activity",
    "dashboard.activityAbout": "Updates about your request.",
    "dashboard.activityStatus": "Request status",
    "dashboard.donorSawRequest": "A donor viewed your request.",
    "dashboard.todayTime": "Today · 14:32",
    "dashboard.responsesDonors": "Responses and donors",
    "dashboard.privacyNote":
      "Contact details are shared only after you choose to continue.",
    "dashboard.interestedDonor": "Interested donor",
    "dashboard.donorGroup": "Declared group: A+",
    "dashboard.confirmAtCenter": "Availability is confirmed at the center.",
    "dashboard.viewResponse": "View response",
    "dashboard.responseDetails":
      "The donor is interested. Eligibility is confirmed by medical staff.",
    "dashboard.requestClosed": "This request is closed.",
    "dashboard.noPatientRequest": "There is no active request right now.",
    "dashboard.medicalNote":
      "Matching and eligibility are confirmed by medical staff.",
    "dashboard.editTitle": "Edit my request",
    "dashboard.createRequest": "Create request",
    "dashboard.createTitle": "Create a blood request",
    "dashboard.sendRequest": "Send request",
    "dashboard.createdByRelative": "Created by a relative",
    "dashboard.saveChanges": "Save changes",
    "dashboard.cancel": "Cancel",
    "dashboard.patientName": "Patient initials",
    "dashboard.hospital": "Hospital",
    "dashboard.units": "Units needed",
    "dashboard.mobileNav": "Mobile navigation",
    "status.Open": "Open",
    "status.Matched": "Matched",
    "status.Closed": "Closed",
    "status.Draft": "Draft",
    "account.Active": "Active",
    "account.Verification": "In verification",
    "account.Suspended": "Suspended",
    "dashboard.createPageSubtitle":
      "Share only the necessary information. You can edit the request later.",
    "dashboard.requestDetails": "Request details",
    "dashboard.afterPublishing": "After publishing",
    "dashboard.privacyPublic":
      "Full personal information is not shown publicly.",
    "dashboard.donorsLimited": "Matched donors can see a limited version.",
    "dashboard.notifyAfterPublish":
      "You will receive notifications when someone views the request or expresses interest.",
    "dashboard.matchIndicative":
      "Matching is indicative. Final confirmation belongs to the center.",
    "dashboard.bloodGroupNeeded": "Required blood group",
    "dashboard.unitsCount": "Number of units",
    "dashboard.hospitalCenter": "Hospital / medical center",
    "dashboard.hospitalPlaceholder": "Search the hospital",
    "dashboard.cityLabel": "City",
    "dashboard.neededBy": "Needed by",
    "dashboard.chooseDate": "Choose a date",
    "dashboard.urgencyLevel": "Urgency level",
    "dashboard.urgencyNormal": "Normal",
    "dashboard.urgencyHigh": "Raised",
    "dashboard.publisher": "Published by",
    "dashboard.privateDetailsNote":
      "The patient's exact details and room number remain private.",
    "dashboard.consentPublish":
      "I confirm I have consent to publish this request.",
    "dashboard.publishRequest": "Publish request",
    "dashboard.saveDraft": "Save as draft",
    "dashboard.requestClosedByMe": "The request was closed by you.",
    "dashboard.publishAgain": "Publish again",
    "dashboard.notificationsSubtitle":
      "Updates about your requests and responses.",
    "dashboard.filterAll": "All",
    "dashboard.filterUnread": "Unread",
    "dashboard.notifSeenTitle": "A donor viewed your request",
    "dashboard.notifSeenDetail": "A+ request · County Hospital · today, 14:32",
    "dashboard.notifInterestTitle": "A donor expressed interest",
    "dashboard.notifInterestDetail": "A+ request · today, 14:45",
    "dashboard.notifUpdatedTitle": "The request was updated",
    "dashboard.notifUpdatedDetail": "Status: waiting · yesterday, 09:10",
    "dashboard.markRead": "Mark as read",
    "dashboard.noUnread": "You have no new notifications.",
    "dashboard.noUnreadHint": "We will write here when an update appears.",
    "dashboard.bloodGroupTitle": "Blood group",
    "dashboard.bloodGroupSubtitle":
      "Find the right group for you for better matching and organization.",
    "dashboard.editBloodGroup": "Edit blood group",
    "dashboard.seeDetails": "See details",
    "dashboard.groupDetailsNote":
      "Compatibility is indicative; the final check belongs to the transfusion center.",
    "dashboard.reset": "Reset",
    "dashboard.demoOnlyNote":
      "Demo prototype: nothing is sent or verified.",
    "dashboard.requestDetailsSubtitle":
      "The request is fictional in this mockup. Patient data is protected.",
    "dashboard.donationRequest": "Donation request · {group}",
    "dashboard.publishedBy": "Published by {role} · {updated}",
    "dashboard.patientLimited": "{patient} · limited information",
    "dashboard.locationLabel": "Location",
    "dashboard.neededLabel": "Needed",
    "dashboard.unitsUntil": "{count} units · until {date}",
    "dashboard.matchConfirmNote":
      "Matching is indicative. Confirm your eligibility with the center staff.",
    "dashboard.markSeen": "Mark as seen",
    "dashboard.imInterested": "I'm interested",
    "dashboard.whatsNext": "What's next?",
    "dashboard.nextStep1": "1  The request appears as seen by you.",
    "dashboard.nextStep2": "2  If you are interested, send your response.",
    "dashboard.nextStep3": "3  Set the next steps directly with the center.",
    "dashboard.seenStateLabel": "After viewing",
    "dashboard.seenStateNote":
      "You have seen this request. We will not repeat it in your recommendations.",
    "dashboard.interestedStateNote":
      "Your demo response was recorded. Nothing was sent to anyone.",
    "dashboard.requestNotFound":
      "This request does not exist or is no longer available.",
    "dashboard.backToRequests": "Back to matched requests",
    "dashboard.donorCentersTitle": "Donation centers",
    "dashboard.donorCentersSubtitle":
      "Find a center and check its schedule before you travel.",
    "dashboard.cityPostal": "City or postal code",
    "dashboard.useMyLocation": "Use my location",
    "dashboard.locationNote":
      "Allow location only if you want to. You can also search manually.",
    "dashboard.centerRegional": "Regional Transfusion Center",
    "dashboard.centerMunicipal": "Municipal Center",
    "dashboard.centerDistanceSchedule": "{distance} km · schedule: {hours}",
    "dashboard.centerRegionalDetails":
      "Str. Pandurilor 1 · Cluj-Napoca · donations Monday–Saturday",
    "dashboard.centerMunicipalDetails":
      "Str. Traian 3 · Cluj-Napoca · donations Monday–Friday",
    "dashboard.noCenters": "No centers match your search.",
    "dashboard.centersMapLabel": "Map with approximate locations",
    "dashboard.centersStaffNote":
      "For details about the chosen center, ask the staff.",
    "dashboard.profileTitle": "Profile",
    "dashboard.profileSubtitle": "Your account data · demo data.",
    "dashboard.memberSince": "member since November 2026",
    "dashboard.fullName": "Full name",
    "dashboard.roleField": "Role",
    "dashboard.locality": "City",
    "dashboard.editProfile": "Edit profile",
    "dashboard.changePassword": "Reset password",
    "dashboard.changePasswordNote":
      "Demo prototype: the password is not changed and nothing is sent.",
    "dashboard.saveProfile": "Save",
    "dashboard.groupSearch": "Blood group search",
    "dashboard.yourGroup": "Your blood group",
    "dashboard.saveGroup": "Save",
    "dashboard.resetGroupTitle": "Reset blood group",
    "dashboard.groupSearchNoMatch": "No group matches your search.",
    "dashboard.phoneLabel": "Phone number",
    "dashboard.phoneUnavailable": "Not available",
    "dashboard.saveChanges": "Save changes",
    "dashboard.cancelChanges": "Cancel changes",
    "dashboard.profileDemoNote":
      "The data is fictional · used only in this mockup.",
    "dashboard.compatibleOnly": "Compatible with my group ({group})",
    "dashboard.compatibleBadge": "Compatible with {group}",
    "dashboard.donorFilterNote":
      "Exact or ABO/Rh compatible · final cross-match happens at the center.",
    "dashboard.notifDonorNewTitle": "New blood request available",
    "dashboard.notifDonorNewDetail": "{group} · {hospital} · review details",
    "dashboard.notifDonorUrgentTitle": "Urgent request nearby",
    "dashboard.notifDonorUrgentDetail":
      "{group} · {hospital} · check eligibility",
    "dashboard.notifDonorCenterTitle": "Donation center schedule",
    "dashboard.notifDonorCenterDetail": "Regional Center · 08:00–14:00",
    "dashboard.notifCenterGuideTitle": "Coordination at the transfusion center",
    "dashboard.notifCenterGuideDetail":
      "Medical staff confirm compatibility and appointment.",
    "dashboard.notifAdminOpenTitle": "Open requests awaiting matches",
    "dashboard.notifAdminOpenDetail":
      "Review active requests in the moderation panel.",
    "dashboard.notifAdminSystemTitle": "Demo moderation workspace",
    "dashboard.notifAdminSystemDetail":
      "All actions stay local in this browser.",
    "dashboard.notifDynamicDetail": "{group} · {hospital} · just now",
    "dashboard.notifAdminMatchedTitle":
      "A donor expressed interest in a request",
    "dashboard.notifDonorResponseSavedTitle": "Interest recorded for request",
    "dashboard.notifFulfilledTitle": "Request marked as fulfilled",
    "dashboard.notifClosedTitle": "Request closed",
    "dashboard.markAllRead": "Mark all as read",
    "dashboard.openRelated": "Open",
    "dashboard.helpTitle": "How RedPulse works",
    "dashboard.helpStep1":
      "Patients and relatives publish minimal request details without exposing full medical records.",
    "dashboard.helpStep2":
      "Donors browse compatible requests, review the advisory eligibility self-check, and express interest.",
    "dashboard.helpStep3":
      "Only the blood transfusion center confirms medical eligibility, compatibility, and the actual donation.",
    "dashboard.helpDemoNote":
      "Demo mode: changes are stored locally in this browser. For medical emergencies, contact 112 or the nearest transfusion center.",
    "dashboard.closeHelp": "Close",
    "dashboard.searchResultsEmpty": "No matching requests or centers found.",
    "dashboard.searchJumpRequests": "View in Requests",
    "dashboard.searchJumpCenters": "View in Centers",
    "dashboard.resetPasswordNote":
      "Opens the password recovery page for this account.",
    "dashboard.backToProfile": "Back to profile",
    "dashboard.categoryLabel": "Account category",
    "status.Fulfilled": "Fulfilled",
    "status.Expired": "Expired",
    "dashboard.publishDraft": "Publish request",
    "dashboard.markFulfilled": "Mark fulfilled",
    "dashboard.reopenRequest": "Reopen",
    "dashboard.expiredHint":
      "Target date ({date}) has passed — update the date or close if no longer needed.",
    "dashboard.liveResponseSummary":
      "Interested donor ({group}, {city}) · recorded in this browser",
    "dashboard.noLiveResponsesYet":
      "No live donor responses recorded yet for your requests.",
    "dashboard.seenStatusDone": "Marked as seen",
    "dashboard.interestedStatusDone":
      "Interest recorded & request status updated",
    "dashboard.eligibilityTitle": "Donor eligibility self-check",
    "dashboard.eligibilitySubtitle":
      "Advisory pre-check based on INTS Romania & WHO intervals. Final clearance is decided only at the center.",
    "dashboard.eligibilityAge": "Age between 18 and 65 years",
    "dashboard.eligibilityWeight": "Body weight over 50 kg",
    "dashboard.eligibilityHealthy":
      "Feeling healthy today (no fever, infection, or recent antibiotics)",
    "dashboard.eligibilityProcedure":
      "No tattoos, piercings, acupuncture, or major surgery in the last 6 months",
    "dashboard.donationTypeLabel": "Last donation type",
    "dashboard.donationWholeBlood": "Whole blood (56-day interval)",
    "dashboard.donationPlatelets": "Platelets (28-day interval)",
    "dashboard.donationPlasma": "Plasma (14-day interval)",
    "dashboard.lastDonationLabel": "Last donation date (optional)",
    "dashboard.eligibilityStatusEligible":
      "Self-check OK: you may schedule a medical screening at a center.",
    "dashboard.eligibilityStatusCooldown":
      "Waiting period active: {days} days remaining (next eligible date: {date}).",
    "dashboard.eligibilityStatusDeferred":
      "Temporary pause recommended: consult center medical staff before traveling.",
    "dashboard.resetEligibility": "Reset self-check",
    "dashboard.centerAddressLabel": "Address",
    "dashboard.centerPhoneLabel": "Phone",
    "dashboard.centerTypesLabel": "Accepted donations",
    "dashboard.centerBookingLabel": "Appointments",
    "dashboard.centerOfficialLink": "Official INTS guidelines",
    "dashboard.centerTypesAll": "Whole blood, platelets, plasma",
    "dashboard.centerTypesWholeBlood": "Whole blood",
    "dashboard.centerBookingWalkIn":
      "Walk-in or phone booking during collection hours",
    "dashboard.centerBookingPhone":
      "Phone confirmation recommended before travel",
    "dashboard.geoFallbackNote":
      "Location permission not granted; showing demo city Cluj-Napoca.",
    "dashboard.geoSuccessNote":
      "Location detected ({lat}, {lon}); showing centers for Cluj-Napoca.",
    "dashboard.openCentersDirectory": "Open centers directory",
  },
  ro: {
    "title.landing": "RedPulse | Donează sânge. Oferă viață.",
    "title.login": "Autentificare | RedPulse",
    "title.adminLogin": "Autentificare administrator | RedPulse",
    "title.home": "Bun venit | RedPulse",
    "title.adminHome": "Panou administrator | RedPulse",
    "title.signup": "Creează un cont | RedPulse",
    "title.signupSuccess": "Cont creat | RedPulse",
    "title.recovery": "Resetează parola | RedPulse",
    "title.recoverySent": "Link trimis | RedPulse",
    "title.createRequest": "Creează o cerere | RedPulse",
    "title.notifications": "Notificări | RedPulse",
    "title.bloodGroup": "Grupa de sange | RedPulse",
    "title.profile": "Profil | RedPulse",
    "language.label": "Selectează limba",
    "brand.home": "Pagina principală RedPulse",
    "landing.adminSignIn": "Autentificare administrator",
    "landing.eyebrow": "Donează sânge. Oferă viață.",
    "landing.title": "Fiecare picătură poate face diferența.",
    "landing.intro":
      "Alege cum dorești să te alături comunității RedPulse.",
    "landing.navLabel": "Alege cum dorești să continui",
    "landing.donor": "Donator",
    "landing.donorDescription":
      "Ajută pacienții donând sânge atunci când poți.",
    "landing.continueDonor": "Continuă ca donator",
    "landing.patient": "Pacient",
    "landing.patientDescription":
      "Găsește sprijinul donatorilor generoși.",
    "landing.continuePatient": "Continuă ca pacient",
    "landing.relative": "Aparținător",
    "landing.relativeDescription":
      "Sprijină un pacient și ajută la gestionarea cererii sale.",
    "landing.continueRelative": "Continuă ca aparținător",
    "landing.footerBrand": "RedPulse · Fiecare donație contează",
    "common.footerNote": "Împreună, putem salva vieți.",
    "common.welcomeNote": "Împreună, putem salva vieți.",
    "common.copyright": "RedPulse · Fiecare donație contează",
    "common.demoNotice":
      "Doar un prototip demonstrativ. Autentificarea este simulată în acest browser; datele nu sunt trimise către un server. Nu introduce o parolă reală.",
    "form.email": "Adresă de e-mail",
    "form.emailPlaceholder": "nume@exemplu.ro",
    "form.password": "Parolă",
    "form.passwordPlaceholder": "Introdu parola",
    "form.showPassword": "Afișează parola",
    "form.hidePassword": "Ascunde parola",
    "form.signingInAs": "Te autentifici ca: {email}",
    "form.longPassword": "Parolă lungă",
    "form.shortPassword": "Parolă scurtă",
    "form.forgotPassword": "Ai uitat parola?",
    "form.login": "Autentificare",
    "form.loginRole": "Rol pentru autentificare",
    "form.roleLabel": "Mă autentific ca",
    "form.signInAdmin": "Autentificare ca administrator",
    "form.noAccount": "Nu ai cont? Creează un cont",
    "form.hasAccount": "Ai deja un cont? Autentificare",
    "form.returnLogin": "Înapoi la autentificare",
    "form.returnPublicLogin": "Înapoi la autentificarea publică",
    "form.demoToggle": "Afișează conturile demonstrative",
    "form.hideDemoToggle": "Ascunde conturile demonstrative",
    "form.adminDemoToggle": "Afișează contul demonstrativ de administrator",
    "form.hideAdminDemoToggle": "Ascunde contul demonstrativ de administrator",
    "form.demoAccounts": "Conturi demonstrative",
    "form.demoAdminAccount": "Cont demonstrativ de administrator",
    "form.demoAccountDetails": "Detalii conturi demonstrative",
    "form.demoAdminDetails": "Detalii cont demonstrativ de administrator",
    "form.demoDonator": "Donator:",
    "form.demoPacient": "Pacient:",
    "form.demoApartinator": "Aparținător:",
    "form.demoPassword": "Parola pentru toate:",
    "form.demoEmail": "E-mail:",
    "form.prototypeNote":
      "Acest prototip verifică datele doar în browserul tău.",
    "form.emailMissing": "Introdu adresa de e-mail.",
    "form.emailInvalid":
      "Introdu o adresă de e-mail validă, de exemplu nume@exemplu.ro.",
    "form.passwordMissing": "Introdu parola.",
    "form.credentialsInvalid":
      "Adresa de e-mail sau parola este incorectă.",
    "common.signedInRole": "Rol autentificat",
    "role.donator": "Donator",
    "role.pacient": "Pacient",
    "role.apartinator": "Aparținător",
    "role.admin": "Administrator",
    "login.welcomeEyebrow": "Donează sânge. Oferă viață.",
    "login.welcomeTitle": "Fiecare picătură poate face diferența.",
    "login.welcomeDescription":
      "Autentifică-te pentru a rămâne aproape de comunitate și de oamenii pe care îi poți ajuta.",
    "login.cardEyebrow": "Bine ai revenit",
    "login.cardTitle": "Autentifică-te în cont",
    "login.cardDescription": "Introdu datele pentru a continua.",
    "login.adminDemoLink": "Autentificare ca administrator",
    "signup.welcomeEyebrow": "Donează sânge. Oferă viață.",
    "signup.welcomeTitle": "O modalitate mai sigură de a sprijini pacienții.",
    "signup.welcomeDescription":
      "Conectăm donatorii cu oamenii care au nevoie de sprijin.",
    "signup.cardEyebrow": "Bine ai venit",
    "signup.cardTitle": "Creează un cont",
    "signup.cardDescription": "Alege rolul potrivit.",
    "signup.roleLabel": "Tip de cont",
    "signup.fullName": "Nume complet",
    "signup.namePlaceholder": "Numele tău",
    "signup.email": "Adresă de e-mail",
    "signup.emailPlaceholder": "nume@exemplu.ro",
    "signup.password": "Parolă",
    "signup.passwordPlaceholder": "Alege o parolă",
    "signup.terms": "Accept termenii și politica de confidențialitate",
    "signup.submit": "Creează contul",
    "signup.loginLink": "Ai deja cont? Autentificare",
    "signupSuccess.cardEyebrow": "Bine ai venit",
    "signupSuccess.cardTitle": "Cont creat",
    "signupSuccess.cardDescription": "Bun venit în comunitatea RedPulse.",
    "signupSuccess.createdFor": "Cont creat pentru {email}",
    "signupSuccess.nextStep": "Autentifică-te cu e-mailul și parola alese.",
    "signupSuccess.loginLink": "Mergi la autentificare",
    "recovery.cardEyebrow": "Bine ai venit",
    "recovery.cardTitle": "Resetează parola",
    "recovery.cardDescription": "Primește un link securizat.",
    "recovery.email": "Adresă de e-mail",
    "recovery.emailPlaceholder": "nume@exemplu.ro",
    "recovery.note":
      "Vei primi un link dacă adresa este asociată unui cont.",
    "recovery.submit": "Trimite linkul de resetare",
    "recovery.back": "Înapoi la autentificare",
    "recoverySent.cardDescription": "Linkul a fost trimis.",
    "recoverySent.confirmation": "Link trimis către {email}",
    "recoverySent.nextStep":
      "Deschide e-mailul și urmează linkul. Expiră în 30 de minute.",
    "admin.welcomeEyebrow": "Zona personalului",
    "admin.welcomeTitle": "Autentifică-te în zona personalului.",
    "admin.welcomeDescription":
      "Această pagină este pentru administratorii RedPulse. Donatorii și pacienții folosesc pagina publică de autentificare.",
    "admin.cardEyebrow": "Autentificare administrator",
    "admin.cardTitle": "Autentificare ca administrator",
    "admin.cardDescription": "Introdu datele de personal pentru a continua.",
    "admin.publicLoginLink": "Nu ești administrator? Autentificare donator",
    "adminHome.title": "Panou administrator",
    "adminHome.subtitle":
      "Monitorizare și gestionare · date demonstrative.",
    "adminHome.summaryLabel": "Rezumatul cererilor",
    "adminHome.activeRequests": "Cereri active",
    "adminHome.matched": "Potrivite",
    "adminHome.closed": "Închise",
    "adminHome.total": "Total cereri",
    "adminHome.recentTitle": "Cereri recente",
    "adminHome.recentDescription":
      "Revizuiește starea și informațiile trimise.",
    "adminHome.recentEmpty": "Încă nu există cereri.",
    "adminHome.openRequests": "Deschide lista cererilor",
    "adminHome.activityTitle": "Activitate",
    "adminHome.activityDescription": "Ultimele evenimente din platformă.",
    "adminHome.activityOpen": "{count} cereri deschise acum",
    "adminHome.activityMatched":
      "{count} cereri potrivite așteaptă confirmarea",
    "adminHome.privacyNote":
      "Datele de sănătate sunt vizibile doar personalului autorizat.",
    "adminRequests.pageTitle": "Gestionarea cererilor | RedPulse",
    "adminRequests.title": "Gestionarea cererilor",
    "adminRequests.subtitle":
      "Revizuiește și actualizează cererile de sânge demonstrative.",
    "adminRequests.filterLabel": "Filtrează după stare",
    "adminRequests.allStatuses": "Toate",
    "adminRequests.counter": "Se afișează {shown} din {total} cereri",
    "adminRequests.patient": "Pacient",
    "adminRequests.group": "Grupă",
    "adminRequests.hospital": "Spital",
    "adminRequests.status": "Stare",
    "adminRequests.actions": "Acțiuni",
    "adminRequests.close": "Închide",
    "adminRequests.delete": "Șterge",
    "adminRequests.empty": "Nicio cerere nu corespunde filtrului.",
    "adminRequests.closeConfirmTitle": "Închizi cererea {code}?",
    "adminRequests.closeConfirmDetail":
      "Cererea {group} din {city} va apărea ca Închisă.",
    "adminRequests.closeConfirmDonors":
      "Donatorii nu o vor mai vedea în potriviri.",
    "adminRequests.closeConfirmPatient":
      "Pacientul primește o notificare cu decizia.",
    "adminRequests.closeConfirmCancel": "Anulează",
    "adminRequests.closeConfirmApply": "Închide cererea",
    "adminUsers.pageTitle": "Gestionarea utilizatorilor | RedPulse",
    "adminUsers.title": "Gestionare utilizatori",
    "adminUsers.subtitle":
      "Conturi demonstrative · panoul de acțiuni este deschis pentru un cont pe rând.",
    "adminUsers.searchLabel": "Caută utilizator",
    "adminUsers.searchPlaceholder": "Nume sau e-mail",
    "adminUsers.roleLabel": "Rol",
    "adminUsers.allRoles": "Toate rolurile",
    "adminUsers.idColumn": "ID",
    "adminUsers.userColumn": "Utilizator",
    "adminUsers.roleColumn": "Rol",
    "adminUsers.actions": "Acțiuni",
    "adminUsers.openActions": "Acțiuni",
    "adminUsers.accountState": "Cont: {state}",
    "adminUsers.changeRole": "Schimbă rolul",
    "adminUsers.suspendAccount": "Suspendă contul",
    "adminUsers.deleteAccount": "Șterge contul",
    "adminUsers.deleteConfirmTitle": "Confirmi ștergerea contului {id}?",
    "adminUsers.deleteConfirmNote":
      "Acțiunea notifică utilizatorul și este definitivă.",
    "adminUsers.deleteApply": "Șterge",
    "adminUsers.deleteCancel": "Anulează",
    "adminUsers.deletedNote": "Contul {id} a fost șters din lista demonstrativă.",
    "adminUsers.empty": "Niciun utilizator nu corespunde filtrului.",
    "adminUsers.total": "{total} conturi demonstrative",
    "adminCompat.pageTitle": "Compatibilitate grupe de sânge | RedPulse",
    "adminCompat.title": "Compatibilitate grupe de sânge",
    "adminCompat.subtitle": "Cine poate dona către cine · date demonstrative.",
    "adminCompat.matrixCaption": "Donator (rânduri) / Primitor (coloane)",
    "adminCompat.donorHeader": "Donator (rânduri)",
    "adminCompat.recipientHeader": "Primitor (coloane)",
    "adminCompat.canDonate": "Bifă = poate dona către",
    "adminCompat.axesNote": "Rândul = donatorul · Coloana = primitorul",
    "adminCompat.selected": "Grupa selectată: {group}",
    "adminCompat.clearSelection": "Șterge selecția",
    "adminCompat.selectedLabel": "GRUPĂ SELECTATĂ",
    "adminCompat.canDonateLabel": "Poate dona către",
    "adminCompat.canReceiveLabel": "Poate primi de la",
    "adminCompat.eligibilityNote":
      "Eligibilitatea finală se confirmă la centrul de donare.",
    "home.welcomeEyebrow": "Îți mulțumim că ești aici",
    "home.welcomeTitle": "Generozitatea ta poate schimba o viață.",
    "home.welcomeDescription":
      "Ești autentificat în RedPulse. Fiecare donație aduce speranța mai aproape.",
    "home.cardEyebrow": "Autentificare finalizată",
    "home.cardTitle": "Bun venit la RedPulse",
    "home.cardDescription":
      "Aceasta este o pagină demonstrativă. Datele contului și ale sesiunii nu sunt salvate.",
    "home.signedIn": "Autentificat ca:",
    "dashboard.search": "Caută cereri, centre sau persoane...",
    "dashboard.help": "Ajutor",
    "dashboard.navLabel": "Navigare în panou",
    "dashboard.home": "Acasă",
    "dashboard.adminHome": "Panou",
    "dashboard.requests": "Cereri",
    "dashboard.users": "Utilizatori",
    "dashboard.bloodGroups": "Vizualizare grupe de sânge",
    "dashboard.centers": "Centre",
    "dashboard.notifications": "Notificări",
    "dashboard.profile": "Profil",
    "dashboard.myAccount": "Contul meu",
    "dashboard.logout": "Ieșire",
    "dashboard.donorHomeEyebrow": "Panoul tău de donator",
    "dashboard.donorHomeTitle": "Următoarea ta donație începe aici",
    "dashboard.donorHomeIntro":
      "Explorează cererile de sânge din apropiere și fă următorul pas când ești pregătit.",
    "dashboard.browseRequests": "Vezi cererile potrivite",
    "dashboard.openRequests": "Cereri deschise",
    "dashboard.openRequestsHint":
      "Cereri demonstrative disponibile pentru consultare.",
    "dashboard.donorHomeNextStep": "Un pas simplu",
    "dashboard.donorHomeSafety":
      "Consultă o cerere, apoi confirmă eligibilitatea cu personalul medical.",
    "dashboard.nearestCenter": "Centru de donare apropiat",
    "dashboard.patientHomeTitle": "Cererea ta, pe scurt",
    "dashboard.relativeHomeTitle": "Cererea pacientului, pe scurt",
    "dashboard.patientHomeIntro":
      "Urmărește progresul cererii, interesul donatorilor și pașii următori într-un singur loc.",
    "dashboard.relativeHomeIntro":
      "Urmărește cererea pacientului, actualizările și pașii următori într-un singur loc.",
    "dashboard.homeRequestLabel": "Rezumatul cererii",
    "dashboard.viewMyRequest": "Vezi cererea mea",
    "dashboard.donorTitle": "Cereri potrivite pentru tine",
    "dashboard.donorSubtitle":
      "Recomandări orientative · confirmă compatibilitatea la centrul de donare.",
    "dashboard.patientTitle": "Cererea mea",
    "dashboard.patientSubtitle":
      "Urmărește progresul și răspunsurile donatorilor.",
    "dashboard.group": "Grupa de sânge",
    "dashboard.distance": "Distanță",
    "dashboard.allGroups": "Toate grupele",
    "dashboard.anyDistance": "Orice distanță",
    "dashboard.applyFilters": "Aplică filtrele",
    "dashboard.newRequests": "{count} cereri noi",
    "dashboard.requestFor": "Cerere pentru sânge {group}",
    "dashboard.distanceKm": "În {distance} km",
    "dashboard.city": "Cluj-Napoca",
    "dashboard.patient": "Pacient",
    "dashboard.unitsNeeded": "{count} unități necesare",
    "dashboard.preliminaryMatch":
      "Potrivire preliminară — verificarea finală se face la centru.",
    "dashboard.seeRequest": "Vezi cererea",
    "dashboard.urgent": "Urgentă",
    "dashboard.nearbyCenters": "Centre apropiate",
    "dashboard.chooseCenter": "Alege un centru pentru detalii și program.",
    "dashboard.approxMap": "Hartă · locație aproximativă",
    "dashboard.centerDistance": "Centrul Regional · 3,2 km",
    "dashboard.viewCenters": "Vezi toate centrele",
    "dashboard.secondCenter": "Centrul Municipal · 8 km",
    "dashboard.noMatches": "Nicio cerere nu corespunde filtrelor.",
    "dashboard.requestActive": "Cerere activă · {group}",
    "dashboard.createdToday": "Cluj-Napoca · creată astăzi",
    "dashboard.waiting": "În așteptare",
    "dashboard.progress": "Progresul cererii",
    "dashboard.published": "Publicată",
    "dashboard.seenBy": "Văzută de {count} donatori",
    "dashboard.responses": "Răspuns",
    "dashboard.editRequest": "Editează cererea",
    "dashboard.closeRequest": "Închide cererea",
    "dashboard.recentActivity": "Activitate recentă",
    "dashboard.activityAbout": "Actualizări despre cererea ta.",
    "dashboard.activityStatus": "Starea cererii",
    "dashboard.donorSawRequest": "Un donator a văzut cererea ta.",
    "dashboard.todayTime": "Astăzi · 14:32",
    "dashboard.responsesDonors": "Răspunsuri și donatori",
    "dashboard.privacyNote":
      "Datele de contact se partajează doar după ce alegi să continui.",
    "dashboard.interestedDonor": "Donator interesat",
    "dashboard.donorGroup": "Grupa declarată: A+",
    "dashboard.confirmAtCenter":
      "Eligibilitatea se confirmă la centrul de donare.",
    "dashboard.viewResponse": "Vezi răspunsul",
    "dashboard.responseDetails":
      "Donatorul este interesat. Personalul medical confirmă eligibilitatea.",
    "dashboard.requestClosed": "Această cerere este închisă.",
    "dashboard.noPatientRequest": "Momentan nu există o cerere activă.",
    "dashboard.medicalNote":
      "Potrivirea și eligibilitatea se confirmă de personalul medical.",
    "dashboard.editTitle": "Editează cererea mea",
    "dashboard.createRequest": "Creează cerere",
    "dashboard.createTitle": "Creează o cerere de sânge",
    "dashboard.sendRequest": "Trimite cererea",
    "dashboard.createdByRelative": "Creată de un aparținător",
    "dashboard.saveChanges": "Salvează modificările",
    "dashboard.cancel": "Anulează",
    "dashboard.patientName": "Inițialele pacientului",
    "dashboard.hospital": "Spital",
    "dashboard.units": "Unități necesare",
    "dashboard.mobileNav": "Navigare mobilă",
    "status.Open": "Deschisă",
    "status.Matched": "Potrivită",
    "status.Closed": "Închisă",
    "status.Draft": "Ciornă",
    "account.Active": "Activ",
    "account.Verification": "În verificare",
    "account.Suspended": "Suspendat",
    "dashboard.createPageSubtitle":
      "Partajează doar informațiile necesare. Poți modifica cererea mai târziu.",
    "dashboard.requestDetails": "Detaliile cererii",
    "dashboard.afterPublishing": "După publicare",
    "dashboard.privacyPublic":
      "Informațiile personale complete nu sunt afișate public.",
    "dashboard.donorsLimited":
      "Donatorii potriviți pot vedea o versiune limitată.",
    "dashboard.notifyAfterPublish":
      "Vei primi notificări când cineva vede cererea sau își exprimă interesul.",
    "dashboard.matchIndicative":
      "Potrivirea este orientativă. Confirmarea finală aparține centrului.",
    "dashboard.bloodGroupNeeded": "Grupa de sânge necesară",
    "dashboard.unitsCount": "Număr de unități",
    "dashboard.hospitalCenter": "Spital / centru medical",
    "dashboard.hospitalPlaceholder": "Caută spitalul",
    "dashboard.cityLabel": "Oraș",
    "dashboard.neededBy": "Data necesară",
    "dashboard.chooseDate": "Alege data",
    "dashboard.urgencyLevel": "Nivel de urgență",
    "dashboard.urgencyNormal": "Normală",
    "dashboard.urgencyHigh": "Ridicată",
    "dashboard.publisher": "Persoana care publică",
    "dashboard.privateDetailsNote":
      "Detaliile exacte ale pacientului și salonului rămân private.",
    "dashboard.consentPublish":
      "Confirm că am acordul de a publica această cerere.",
    "dashboard.publishRequest": "Publică cererea",
    "dashboard.saveDraft": "Salvează ca ciornă",
    "dashboard.requestClosedByMe": "Cererea a fost închisă de tine.",
    "dashboard.publishAgain": "Publică din nou",
    "dashboard.notificationsSubtitle":
      "Actualizări despre cererile și răspunsurile tale.",
    "dashboard.filterAll": "Toate",
    "dashboard.filterUnread": "Necitite",
    "dashboard.notifSeenTitle": "Un donator a văzut cererea ta",
    "dashboard.notifSeenDetail":
      "Cererea A+ · Spitalul Județean · astăzi, 14:32",
    "dashboard.notifInterestTitle": "Un donator și-a exprimat interesul",
    "dashboard.notifInterestDetail": "Cererea A+ · astăzi, 14:45",
    "dashboard.notifUpdatedTitle": "Cererea a fost actualizată",
    "dashboard.notifUpdatedDetail": "Status: în așteptare · ieri, 09:10",
    "dashboard.markRead": "Marchează ca citit",
    "dashboard.noUnread": "Nu ai notificări noi.",
    "dashboard.noUnreadHint": "Îți vom scrie aici când apare o actualizare.",
    "dashboard.bloodGroupTitle": "Grupa de sange",
    "dashboard.bloodGroupSubtitle":
      "Găsește grupa potrivită pentru tine pentru o mai bună organizare.",
    "dashboard.editBloodGroup": "Editează grupa de sânge",
    "dashboard.seeDetails": "Vezi detalii",
    "dashboard.groupDetailsNote":
      "Compatibilitatea este orientativă; verificarea finală aparține centrului de transfuzie.",
    "dashboard.reset": "Resetează",
    "dashboard.demoOnlyNote":
      "Prototip demonstrativ: nu se trimite și nu se verifică nimic.",
    "dashboard.requestDetailsSubtitle":
      "Cererea este fictivă în această machetă. Datele pacientului sunt protejate.",
    "dashboard.donationRequest": "Cerere de donare · {group}",
    "dashboard.publishedBy": "Publicată de {role} · {updated}",
    "dashboard.patientLimited": "{patient} · informații limitate",
    "dashboard.locationLabel": "Locație",
    "dashboard.neededLabel": "Necesar",
    "dashboard.unitsUntil": "{count} unități · până la {date}",
    "dashboard.matchConfirmNote":
      "Potrivirea este orientativă. Confirmă eligibilitatea cu personalul centrului.",
    "dashboard.markSeen": "Marchează ca văzută",
    "dashboard.imInterested": "Sunt interesat(ă)",
    "dashboard.whatsNext": "Ce urmează?",
    "dashboard.nextStep1": "1  Cererea apare ca văzută de tine.",
    "dashboard.nextStep2": "2  Dacă te interesează, trimite răspunsul.",
    "dashboard.nextStep3": "3  Stabilește pașii direct cu centrul.",
    "dashboard.seenStateLabel": "Stare după vizualizare",
    "dashboard.seenStateNote":
      "Ai văzut această cerere. Nu o vom repeta în recomandările tale.",
    "dashboard.interestedStateNote":
      "Răspunsul tău demonstrativ a fost înregistrat. Nu s-a trimis nimic nimănui.",
    "dashboard.requestNotFound":
      "Această cerere nu există sau nu mai este disponibilă.",
    "dashboard.backToRequests": "Înapoi la cererile potrivite",
    "dashboard.donorCentersTitle": "Centre de donare",
    "dashboard.donorCentersSubtitle":
      "Găsește un centru și verifică programul înainte de deplasare.",
    "dashboard.cityPostal": "Oraș sau cod poștal",
    "dashboard.useMyLocation": "Folosește locația mea",
    "dashboard.locationNote":
      "Permite locația doar dacă dorești. Poți căuta și manual.",
    "dashboard.centerRegional": "Centrul Regional de Transfuzie",
    "dashboard.centerMunicipal": "Centrul Municipal",
    "dashboard.centerDistanceSchedule": "{distance} km · program: {hours}",
    "dashboard.centerRegionalDetails":
      "Str. Pandurilor 1 · Cluj-Napoca · donări luni–sâmbătă",
    "dashboard.centerMunicipalDetails":
      "Str. Traian 3 · Cluj-Napoca · donări luni–vineri",
    "dashboard.noCenters": "Niciun centru nu corespunde căutării.",
    "dashboard.centersMapLabel": "HARTĂ CU LOCAȚII APROXIMATIVE",
    "dashboard.centersStaffNote":
      "Pentru detalii despre centrul ales, contactează personalul.",
    "dashboard.profileTitle": "Profil",
    "dashboard.profileSubtitle": "Datele contului tău · date demonstrative.",
    "dashboard.memberSince": "membru din noiembrie 2026",
    "dashboard.fullName": "Nume complet",
    "dashboard.roleField": "Rol",
    "dashboard.locality": "Localitate",
    "dashboard.editProfile": "Editează profilul",
    "dashboard.changePassword": "Resetează parola",
    "dashboard.changePasswordNote":
      "Prototip demonstrativ: parola nu se schimbă și nu se trimite nimic.",
    "dashboard.saveProfile": "Salvează",
    "dashboard.groupSearch": "Grupe de sânge – Căutare",
    "dashboard.yourGroup": "Grupa ta de sânge",
    "dashboard.saveGroup": "Salvează",
    "dashboard.resetGroupTitle": "Resetează grupa de sânge",
    "dashboard.groupSearchNoMatch": "Nicio grupă nu corespunde căutării.",
    "dashboard.phoneLabel": "Număr de telefon",
    "dashboard.phoneUnavailable": "Nespecificat",
    "dashboard.saveChanges": "Salvează modificările",
    "dashboard.cancelChanges": "Anulează modificările",
    "dashboard.profileDemoNote":
      "Datele sunt fictive · folosite doar în această machetă.",
    "dashboard.compatibleOnly": "Compatibile cu grupa mea ({group})",
    "dashboard.compatibleBadge": "Compatibilă cu {group}",
    "dashboard.donorFilterNote":
      "Potrivire exactă sau compatibilă ABO/Rh · testarea finală se face la centru.",
    "dashboard.notifDonorNewTitle": "Cerere nouă de sânge disponibilă",
    "dashboard.notifDonorNewDetail": "{group} · {hospital} · vezi detaliile",
    "dashboard.notifDonorUrgentTitle": "Cerere urgentă în apropiere",
    "dashboard.notifDonorUrgentDetail":
      "{group} · {hospital} · verifică eligibilitatea",
    "dashboard.notifDonorCenterTitle": "Programul centrelor de donare",
    "dashboard.notifDonorCenterDetail": "Centrul Regional · 08:00–14:00",
    "dashboard.notifCenterGuideTitle": "Coordonare cu centrul de transfuzie",
    "dashboard.notifCenterGuideDetail":
      "Personalul medical confirmă compatibilitatea și programarea.",
    "dashboard.notifAdminOpenTitle": "Cereri deschise care așteaptă potriviri",
    "dashboard.notifAdminOpenDetail":
      "Verifică cererile active în panoul de moderare.",
    "dashboard.notifAdminSystemTitle": "Spațiu demonstrativ de moderare",
    "dashboard.notifAdminSystemDetail":
      "Toate acțiunile rămân locale în acest browser.",
    "dashboard.notifDynamicDetail": "{group} · {hospital} · chiar acum",
    "dashboard.notifAdminMatchedTitle":
      "Un donator și-a exprimat interesul pentru o cerere",
    "dashboard.notifDonorResponseSavedTitle": "Interes înregistrat pentru cerere",
    "dashboard.notifFulfilledTitle": "Cerere marcată ca îndeplinită",
    "dashboard.notifClosedTitle": "Cerere închisă",
    "dashboard.markAllRead": "Marchează tot ca citit",
    "dashboard.openRelated": "Deschide",
    "dashboard.helpTitle": "Cum funcționează RedPulse",
    "dashboard.helpStep1":
      "Pacienții și aparținătorii publică detalii minime despre cerere, fără dosare medicale complete.",
    "dashboard.helpStep2":
      "Donatorii consultă cererile compatibile, parcurg autoevaluarea orientativă și își exprimă interesul.",
    "dashboard.helpStep3":
      "Doar centrul de transfuzie confirmă eligibilitatea medicală, compatibilitatea și donarea efectivă.",
    "dashboard.helpDemoNote":
      "Mod demonstrativ: modificările sunt salvate local în acest browser. Pentru urgențe medicale, sună la 112 sau contactează centrul de transfuzie.",
    "dashboard.closeHelp": "Închide",
    "dashboard.searchResultsEmpty": "Nu s-au găsit cereri sau centre potrivite.",
    "dashboard.searchJumpRequests": "Vezi în Cereri",
    "dashboard.searchJumpCenters": "Vezi în Centre",
    "dashboard.resetPasswordNote":
      "Deschide pagina de recuperare a parolei pentru acest cont.",
    "dashboard.backToProfile": "Înapoi la profil",
    "dashboard.categoryLabel": "Categorie cont",
    "status.Fulfilled": "Îndeplinită",
    "status.Expired": "Expirată",
    "dashboard.publishDraft": "Publică cererea",
    "dashboard.markFulfilled": "Marchează îndeplinită",
    "dashboard.reopenRequest": "Redeschide",
    "dashboard.expiredHint":
      "Data țintă ({date}) a trecut — actualizează data sau închide cererea.",
    "dashboard.liveResponseSummary":
      "Donator interesat ({group}, {city}) · înregistrat în acest browser",
    "dashboard.noLiveResponsesYet":
      "Încă nu există răspunsuri înregistrate pentru cererile tale.",
    "dashboard.seenStatusDone": "Marcată ca văzută",
    "dashboard.interestedStatusDone":
      "Interes înregistrat și status actualizat",
    "dashboard.eligibilityTitle": "Autoevaluare orientativă donator",
    "dashboard.eligibilitySubtitle":
      "Verificare preliminară conform intervalelor INTS România și OMS. Decizia finală aparține centrului de transfuzie.",
    "dashboard.eligibilityAge": "Vârstă între 18 și 65 de ani",
    "dashboard.eligibilityWeight": "Greutate corporală peste 50 kg",
    "dashboard.eligibilityHealthy":
      "Stare bună de sănătate azi (fără febră, infecții sau antibiotice recente)",
    "dashboard.eligibilityProcedure":
      "Fără tatuaje, piercinguri, acupunctură sau intervenții majore în ultimele 6 luni",
    "dashboard.donationTypeLabel": "Tipul ultimei donări",
    "dashboard.donationWholeBlood": "Sânge total (interval 56 de zile)",
    "dashboard.donationPlatelets": "Trombocite (interval 28 de zile)",
    "dashboard.donationPlasma": "Plasmă (interval 14 zile)",
    "dashboard.lastDonationLabel": "Data ultimei donări (opțional)",
    "dashboard.eligibilityStatusEligible":
      "Autoevaluare OK: te poți programa pentru evaluarea medicală la centru.",
    "dashboard.eligibilityStatusCooldown":
      "Perioadă de așteptare activă: mai sunt {days} zile (următoarea dată eligibilă: {date}).",
    "dashboard.eligibilityStatusDeferred":
      "Amânare recomandată: consultă personalul medical al centrului înainte de deplasare.",
    "dashboard.resetEligibility": "Resetează evaluarea",
    "dashboard.centerAddressLabel": "Adresă",
    "dashboard.centerPhoneLabel": "Telefon",
    "dashboard.centerTypesLabel": "Tipuri de donare",
    "dashboard.centerBookingLabel": "Programări",
    "dashboard.centerOfficialLink": "Ghid oficial INTS",
    "dashboard.centerTypesAll": "Sânge total, trombocite, plasmă",
    "dashboard.centerTypesWholeBlood": "Sânge total",
    "dashboard.centerBookingWalkIn":
      "Prezentare directă sau programare telefonică în orele de recoltare",
    "dashboard.centerBookingPhone":
      "Recomandată confirmarea telefonică înainte de deplasare",
    "dashboard.geoFallbackNote":
      "Permisiunea de locație nu a fost acordată; se afișează orașul demonstrativ Cluj-Napoca.",
    "dashboard.geoSuccessNote":
      "Locație detectată ({lat}, {lon}); se afișează centrele din Cluj-Napoca.",
    "dashboard.openCentersDirectory": "Deschide lista centrelor",
  },
};

// Citește preferința salvată; orice valoare nesuportată (sau ilizibilă)
// revine la limba implicită a aplicației, româna.
export function getLanguage() {
  try {
    const savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return SUPPORTED_LANGUAGES.includes(savedLanguage) ? savedLanguage : "ro";
  } catch (error) {
    console.error("Could not read the saved language preference.", error);
    return "ro";
  }
}

// Caută un șir în limba dată și substituie {name} din `replacements`.
// Aruncă excepție când o cheie nu are traducere, ca interfața netradusă
// să fie prinsă în dezvoltare, nu de vizitatori.
export function translate(key, language = getLanguage(), replacements = {}) {
  const message = messages[language]?.[key];
  if (!message) {
    throw new Error(`Missing ${language} translation for "${key}".`);
  }

  return Object.entries(replacements).reduce(
    (text, [name, value]) => text.replace(`{${name}}`, value),
    message,
  );
}

// Composable folosit în fiecare vizualizare: întoarce limba reactivă, un
// setLanguage() care salvează alegerea și actualizează <html lang>, și t()
// legat de limba curentă, ca șabloanele să poată apela t("form.email").
export function useLanguage() {
  const savedLanguage = getLanguage();
  if (currentLanguage.value !== savedLanguage) {
    currentLanguage.value = savedLanguage;
  }
  document.documentElement.lang = currentLanguage.value;

  // Validează limba cerută, o salvează, actualizează valoarea reactivă
  // partajată (fiecare vizualizare deschisă se reafișează) și <html lang>.
  function setLanguage(nextLanguage) {
    if (!SUPPORTED_LANGUAGES.includes(nextLanguage)) {
      throw new RangeError(`Unsupported language: ${nextLanguage}`);
    }

    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLanguage);
    currentLanguage.value = nextLanguage;
    document.documentElement.lang = nextLanguage;
  }

  return {
    language: currentLanguage,
    setLanguage,
    t: (key, replacements) =>
      translate(key, currentLanguage.value, replacements),
  };
}
