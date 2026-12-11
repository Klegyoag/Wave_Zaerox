// Searchable FAQ index from the supplied legacy website source.
export const FAQ_SEARCH_DATA = [
  {
    "category": "General",
    "text": "what is wave? wave is an android app focused on two experiences: sharing audio with nearby devices and live speech translation with captions."
  },
  {
    "category": "Connectivity",
    "text": "does audio share require internet? local audio sharing is designed to work over supported wi-fi, mobile hotspot, or bluetooth connections without routing the audio stream through the internet. device and feature compatibility can vary."
  },
  {
    "category": "Billing",
    "text": "is live translation free? audio share is planned to be free. live translation uses prepaid credits charged for actual processed translation usage; final public package prices are pending."
  },
  {
    "category": "Getting Started",
    "text": "how do i start a session? choose audio share or live translation, select the network method, choose host, then follow the create-session flow. a receiver chooses the same feature and method, then joins."
  },
  {
    "category": "Accounts",
    "text": "do i need an account? for live translation, the approved product plan requires host and receiver participants to sign in. audio share is intended to remain accessible without mandatory purchase login."
  },
  {
    "category": "Getting Started",
    "text": "can a host approve receivers? yes. audio share supports a session setting for join approval. when it is enabled, the host reviews each join request; when disabled, valid receivers may join directly."
  },
  {
    "category": "Connectivity",
    "text": "can i use bluetooth to relay to unlimited phones? no unlimited capacity is promised. bluetooth range, mesh relay, timing and support differ by android device; multi-hop behavior is a development objective that needs real-device testing."
  },
  {
    "category": "Translation",
    "text": "which languages are supported? tamil and english are primary planned languages. the supported release language list will appear in the app and official documentation after validation."
  },
  {
    "category": "Billing",
    "text": "how are live translation credits charged? the approved payment model uses prepaid credits and actual processed translation minutes rather than charging the complete duration of a session."
  },
  {
    "category": "Billing",
    "text": "can participants share the translation cost? the product plan includes host-paid and participant cost-sharing options. the exact split controls and release availability will be confirmed with the payment implementation."
  },
  {
    "category": "Billing",
    "text": "what happens when translation credits run out? the intended flow pauses the paid translation portion while keeping the session alive, allowing an authorized payer to top up and resume."
  },
  {
    "category": "Downloads",
    "text": "where can i download wave? the intended android distribution channels are a direct official apk and google play. this demo website does not publish an unverified apk or store url."
  },
  {
    "category": "Downloads",
    "text": "what android version is required? the minimum supported android version and compatibility matrix will be published after real-device checks."
  },
  {
    "category": "Connectivity",
    "text": "can i listen with the screen off? background listening and reconnection are important engineering requirements. actual support may depend on android permissions, battery settings and release testing."
  }
] as const;
