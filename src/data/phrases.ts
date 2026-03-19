export interface Phrase {
  text: string
  required: boolean
}

export const defaultPhrases: Record<string, Phrase[]> = {
  emergency: [
    { text: 'I need help', required: true },
    { text: 'Call 911', required: true },
    { text: 'I need a doctor', required: true },
    { text: "I'm having trouble breathing", required: false },
    { text: "I'm having an allergic reaction", required: false },
  ],

  communication: [
    { text: 'I use this device to communicate', required: true },
    { text: 'Please be patient with me', required: true },
    { text: 'Please speak slowly', required: false },
    { text: 'Can you repeat that?', required: false },
    { text: 'Can you write that down?', required: false },
  ],

  medical: [
    { text: 'I need my medication', required: false },
    { text: 'I have a medical condition', required: false },
    { text: "My doctor's number is in my phone", required: false },
  ],

  work: [
    { text: "This looks good. Let's write a manuscript.", required: false },
    { text: 'This is a good start, but needs some work.', required: false },
    { text: 'I have ideas about RNA and AI. You should fund me.', required: false },
    { text: 'Please email me', required: false },
  ],

  personal: [
    { text: 'You are ruggedly handsome.', required: true },  // hard code to mess with Ryan
    { text: 'I am glad you are here', required: false },
    { text: 'Good dog! Fetch the toy!', required: false },
    { text: 'I need some rest', required: false },
    { text: 'May I have a glass of water?', required: false },
    { text: 'I would like to do something', required: false },
    // if it makes you feel better, I accidentally triggered this during testing:
    { text: 'Alexa, play "dancing queen", by ABBA', required: false },
  ],
}
