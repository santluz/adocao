
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generatePetDescription = async (pet: { name: string; breed: string; type: string; age: string }): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Escreva uma descrição curta, fofa e cativante para um pet que está para adoção.
      Nome: ${pet.name}
      Raça: ${pet.breed}
      Espécie: ${pet.type}
      Idade: ${pet.age}
      O texto deve ser em Português do Brasil, amigável e focar no temperamento ideal para uma família. Máximo de 150 caracteres.`,
    });
    
    return response.text || 'Um amiguinho muito especial esperando por você!';
  } catch (error) {
    console.error('Error generating description:', error);
    return 'Este pet é cheio de energia e amor para dar. Venha conhecê-lo!';
  }
};
