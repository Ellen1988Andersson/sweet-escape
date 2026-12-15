
export type SugarMessageCategory =
  | "weight"
  | "teeth"
  | "diabetes"
  | "heart"
  | "liver"
  | "cancer"
  | "hidden-sugar"
  | "snacks"
  | "body";

export interface SugarMessage {
  id: number;
  category: SugarMessageCategory;
  message: string;
}

export const sugarMessages: SugarMessage[] = [
  // WEIGHT
  {
    id: 1,
    category: "weight",
    message:
      "That sugary drink can add a lot of calories without making you feel full. Those calories still count.",
  },
  {
    id: 2,
    category: "weight",
    message:
      "Regular sugary drinks can contribute to weight gain over time. A daily habit can have a bigger impact than you think.",
  },
  {
    id: 3,
    category: "weight",
    message:
      "A snack may take two minutes to eat. The extra energy can still contribute to weight gain if it regularly pushes your intake above what your body uses.",
  },
  {
    id: 4,
    category: "weight",
    message:
      "Liquid sugar is easy to miss. You can drink a surprising amount of calories without feeling satisfied.",
  },
  {
    id: 5,
    category: "weight",
    message:
      "Frequent sugary drinks are strongly linked to overweight and obesity. That 'little treat' can become a regular source of excess calories.",
  },
  {
    id: 6,
    category: "weight",
    message:
      "Repeatedly taking in more energy than your body uses can lead to weight gain. Added sugar makes it easy to take in extra energy.",
  },

  // TEETH
  {
    id: 7,
    category: "teeth",
    message:
      "Sugar feeds bacteria in dental plaque. They produce acid that attacks your enamel and can cause cavities.",
  },
  {
    id: 8,
    category: "teeth",
    message:
      "Every sugary snack gives plaque bacteria more fuel to produce enamel-damaging acid. Your teeth don't get a day off.",
  },
  {
    id: 9,
    category: "teeth",
    message:
      "Tooth decay can mean fillings, pain, infections and sometimes tooth loss. Sugar is not worth that damage.",
  },
  {
    id: 10,
    category: "teeth",
    message:
      "Sipping a sugary drink over a long period repeatedly exposes your teeth to sugar. Choose water instead.",
  },
  {
    id: 11,
    category: "teeth",
    message:
      "Free sugars are a major cause of tooth decay. The damage can build up over time, not just after one sweet.",
  },

  // DIABETES
  {
    id: 12,
    category: "diabetes",
    message:
      "Frequently drinking sugary beverages is associated with a higher risk of type 2 diabetes. Think beyond the taste of the next sip.",
  },
  {
    id: 13,
    category: "diabetes",
    message:
      "Type 2 diabetes can damage blood vessels, nerves, kidneys and eyes. Your long-term eating and drinking habits matter.",
  },
  {
    id: 14,
    category: "diabetes",
    message:
      "A high intake of sugary drinks is linked to type 2 diabetes. Making them an everyday habit is a risk worth reconsidering.",
  },
  {
    id: 15,
    category: "diabetes",
    message:
      "Type 2 diabetes is not just about blood sugar. It can affect your eyesight, circulation, nerves and kidney function.",
  },

  // HEART
  {
    id: 16,
    category: "heart",
    message:
      "Frequent sugary drink consumption is associated with a higher risk of heart disease. Your heart is affected by more than just exercise.",
  },
  {
    id: 17,
    category: "heart",
    message:
      "Too much free sugar can contribute to excess calorie intake and weight gain—both important for long-term heart health.",
  },
  {
    id: 18,
    category: "heart",
    message:
      "Your heart works around the clock. A pattern of high-sugar drinks can add to health risks that build over years.",
  },

  // LIVER
  {
    id: 19,
    category: "liver",
    message:
      "Frequent sugary drink consumption is associated with fatty liver disease. Your liver has more important jobs than dealing with excess sugar.",
  },
  {
    id: 20,
    category: "liver",
    message:
      "Too many calories from sugary foods and drinks can contribute to weight gain, which can increase the risk of fat building up in the liver.",
  },
  {
    id: 21,
    category: "liver",
    message:
      "Fatty liver disease can progress and damage the liver in some people. Regularly choosing sugary drinks is a habit worth questioning.",
  },

  // CANCER
  {
    id: 22,
    category: "cancer",
    message:
      "Regular sugary drinks can contribute to weight gain. Excess body fat increases the risk of at least 13 types of cancer.",
  },
  {
    id: 23,
    category: "cancer",
    message:
      "Sugar is not proven to directly cause cancer. But sugary drinks can promote weight gain, and excess body fat is a cause of several cancers.",
  },
  {
    id: 24,
    category: "cancer",
    message:
      "Your everyday habits can affect your long-term cancer risk. Regular sugary drinks can contribute to weight gain—one risk factor you can work to reduce.",
  },

  // HIDDEN SUGAR
  {
    id: 25,
    category: "hidden-sugar",
    message:
      "Sugar can hide in ketchup, sauces, breakfast cereals, flavoured yoghurt and ready meals. Check the label before you assume.",
  },
  {
    id: 26,
    category: "hidden-sugar",
    message:
      "A food doesn't have to taste like candy to contain added sugar. Sweetness can be hiding in everyday products.",
  },
  {
    id: 27,
    category: "hidden-sugar",
    message:
      "Honey, syrups and sugar added to food still count as free sugars. A 'natural' label doesn't make them harmless.",
  },
  {
    id: 28,
    category: "hidden-sugar",
    message:
      "The ingredients list can reveal added sugar under different names. Don't let clever packaging make the choice for you.",
  },

  // SNACKS
  {
    id: 29,
    category: "snacks",
    message:
      "That biscuit gives you sugar and energy, but very little of the fibre, vitamins and minerals your body needs. Is it worth making it a habit?",
  },
  {
    id: 30,
    category: "snacks",
    message:
      "Sweets, cakes and biscuits can be high in free sugars and calories. Eating them often can make a balanced diet harder to maintain.",
  },
  {
    id: 31,
    category: "snacks",
    message:
      "A sweet snack is not a nutritional necessity. Your body can get the energy it needs from many more nourishing foods.",
  },
  {
    id: 32,
    category: "snacks",
    message:
      "The problem is not one sweet. It's when snacks high in added sugar become an automatic everyday habit.",
  },
  {
    id: 33,
    category: "snacks",
    message:
      "Frequent sugary snacks mean repeated sugar exposure for your teeth and extra calories in your diet. Pause before making it routine.",
  },

  // BODY
  {
    id: 34,
    category: "body",
    message:
      "Your body needs glucose, but it does not need sweets. It can get glucose from carbohydrates in everyday foods.",
  },
  {
    id: 35,
    category: "body",
    message:
      "Free sugars add energy without bringing the fibre and range of nutrients found in whole foods. Your body deserves more than empty calories.",
  },
  {
    id: 36,
    category: "body",
    message:
      "A high intake of free sugars can push more nutritious foods out of your diet. What you eat instead matters too.",
  },
  {
    id: 37,
    category: "body",
    message:
      "You don't need added sugar to function. Your body can make the glucose it needs from other nutrients.",
  },
  {
    id: 38,
    category: "body",
    message:
      "Free sugars include sugar added to food, plus sugars in honey, syrups and fruit juice. They are not the same as the sugar inside whole fruit.",
  },
  {
    id: 39,
    category: "body",
    message:
      "WHO recommends keeping free sugars below 10% of daily energy intake, and suggests that below 5% may bring extra health benefits.",
  },
  {
    id: 40,
    category: "body",
    message:
      "The effects of a high-sugar routine can add up: tooth decay, excess calorie intake and a higher risk of several long-term health problems.",
  },
];


// Shuffles messages randomly without repetition.
export function shuffleSugarMessages(): SugarMessage[] {
  const shuffled = [...sugarMessages];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}
