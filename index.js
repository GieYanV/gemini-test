// run `node index.js` in the terminal

//console.log(`Hello Node.js v${process.versions.node}!`);

const { GoogleGenerativeAI } = require('@google/generative-ai');
//const API_KEY = 'GEMINI_API_KEY';

async function singleRequest() {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

  const model = genAI.getGenerativeModel({
    model: 'models/gemini-2.5-pro',
  });
  
  const result = await model.generateContent({
    contents: [
      {
        role: 'user',
        parts: [
          {
            text: `Explain how AI works in a few words`
          },
        ],
      },
    ],
  });
  const response = await result.response;
  console.log(JSON.stringify(response));
}

singleRequest();
