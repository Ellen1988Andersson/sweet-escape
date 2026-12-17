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
      "That sugary drink comes with extra calories but won't keep you full. Not exactly a winning deal, is it?",
  },
  {
    id: 2,
    category: "weight",
    message:
      "Your daily sugary drink might seem harmless. But those extra calories can add up over time and contribute to weight gain. Still worth it?",
  },
  {
    id: 3,
    category: "weight",
    message:
      "Two minutes to eat, but the extra energy still counts. If snacks regularly push your calorie intake above what your body uses, weight gain can follow. Just saying.",
  },
  {
    id: 4,
    category: "weight",
    message:
      "Liquid calories are sneaky. You can drink a surprising amount of energy without feeling full. Your stomach didn't even get the memo.",
  },
  {
    id: 5,
    category: "weight",
    message:
      "That little sugary drink habit can add up. Frequent sugary drinks are linked to weight gain and obesity. Maybe it's time to rethink that daily treat?",
  },
  {
    id: 6,
    category: "weight",
    message:
      "Your body uses energy. When you regularly take in more than you burn, weight gain can follow. Added sugar makes those extra calories surprisingly easy to miss.",
  },

  // TEETH
  {
    id: 7,
    category: "teeth",
    message:
      "Think sugar only gives you a quick energy boost? Plaque bacteria love it too. They turn sugar into acid that attacks your enamel. Lovely little party for them. Not so much for your teeth.",
  },
  {
    id: 8,
    category: "teeth",
    message:
      "Think your teeth are getting away with that sweet snack? Think again. Plaque bacteria turn sugar into acid that attacks your enamel. Your teeth aren't impressed.",
  },
  {
    id: 9,
    category: "teeth",
    message:
      "Cavities aren't exactly a glamorous look. Tooth decay can mean fillings, pain, infections and even tooth loss. Is that sweet really worth the dental drama?",
  },
  {
    id: 10,
    category: "teeth",
    message:
      "Sipping a sugary drink all afternoon keeps exposing your teeth to sugar. Give them a break. Water is a much better choice.",
  },
  {
    id: 11,
    category: "teeth",
    message:
      "One sweet doesn't automatically ruin your teeth, but frequent sugar exposure increases the risk of tooth decay. Your enamel has limits. Don't keep testing them.",
  },

  // DIABETES
  {
    id: 12,
    category: "diabetes",
    message:
      "That daily sugary drink habit deserves a second thought. Frequent consumption is associated with a higher risk of type 2 diabetes. Your future self might thank you for skipping it.",
  },
  {
    id: 13,
    category: "diabetes",
    message:
      "Type 2 diabetes is more than high blood sugar. It can damage your blood vessels, nerves, kidneys and eyes. That's a lot more serious than a sugar craving.",
  },
  {
    id: 14,
    category: "diabetes",
    message:
      "Regular sugary drinks are linked to a higher risk of type 2 diabetes. No, one soda won't give you diabetes. But making it an everyday habit is worth questioning.",
  },
  {
    id: 15,
    category: "diabetes",
    message:
      "Type 2 diabetes doesn't just affect blood sugar. Your eyesight, circulation, nerves and kidney function can all be affected. Think long-term, not just about the next bite.",
  },

  // HEART
  {
    id: 16,
    category: "heart",
    message:
      "Your heart works 24/7. Frequent sugary drink consumption is associated with a higher risk of heart disease. Maybe give your heart a better deal?",
  },
  {
    id: 17,
    category: "heart",
    message:
      "Too much free sugar can mean extra calories and weight gain. Both can affect your long-term heart health. Your heart deserves better than another sugary habit.",
  },
  {
    id: 18,
    category: "heart",
    message:
      "Your heart doesn't get to clock out. High-sugar habits can contribute to health risks that build over time. One craving isn't worth turning into a daily routine.",
  },

  // LIVER
  {
    id: 19,
    category: "liver",
    message:
      "Are you living on a prayer or praying on a liver? Frequent sugary drink consumption is associated with fatty liver disease. Your liver deserves better than your sugar habits.",
  },
  {
    id: 20,
    category: "liver",
    message:
      "Too many calories from sugary foods and drinks can contribute to weight gain, which increases the risk of fat building up in your liver. Your liver didn't sign up for that.",
  },
  {
    id: 21,
    category: "liver",
    message:
      "Fatty liver disease can progress and cause serious liver damage in some people. It's another reason to rethink those regular sugary drinks. Your liver is counting on you.",
  },

  // CANCER
  {
    id: 22,
    category: "cancer",
    message:
      "Here's a fact worth thinking about: excess body fat increases the risk of several types of cancer. Sugary drinks can contribute to weight gain. Your everyday habits matter.",
  },
  {
    id: 23,
    category: "cancer",
    message:
      "Let's get one thing straight: sugar itself isn't proven to directly cause cancer. But sugary drinks can contribute to weight gain, and excess body fat increases the risk of several cancers. Facts matter.",
  },
  {
    id: 24,
    category: "cancer",
    message:
      "Your daily choices can influence your long-term health. Regular sugary drinks can contribute to weight gain, which is one risk factor for several cancers. That's worth a pause, isn't it?",
  },

  // HIDDEN SUGAR
  {
    id: 25,
    category: "hidden-sugar",
    message:
      "Plot twist: sugar isn't just hiding in candy. Ketchup, sauces, cereals and flavoured yoghurt can contain added sugar too. Check those labels. Don't get played.",
  },
  {
    id: 26,
    category: "hidden-sugar",
    message:
      "Just because it doesn't taste like candy doesn't mean it's sugar-free. Added sugar loves hiding in everyday foods. Nice try, packaging.",
  },
  {
    id: 27,
    category: "hidden-sugar",
    message:
      "Honey, syrups and other sweeteners still count as free sugars. Natural doesn't automatically mean harmless. Don't let a fancy label fool you.",
  },
  {
    id: 28,
    category: "hidden-sugar",
    message:
      "Sugar has aliases. Check the ingredients list for different names for added sugar before that innocent-looking package fools you. Nice try, food industry.",
  },

  // SNACKS
  {
    id: 29,
    category: "snacks",
    message:
      "That biscuit brings sugar and calories, but very little fibre, vitamins or minerals. Your body deserves more than a quick sugar fix. Just saying.",
  },
  {
    id: 30,
    category: "snacks",
    message:
      "Sweets, cakes and biscuits can pack plenty of free sugar and calories. Eating them often can make a balanced diet harder to maintain. Is that snack really calling the shots?",
  },
  {
    id: 31,
    category: "snacks",
    message:
      "Your body doesn't need sweets to survive. There are plenty of more nourishing ways to get the energy and nutrients you need. Don't confuse a craving with a necessity.",
  },
  {
    id: 32,
    category: "snacks",
    message:
      "One sweet isn't the villain. The problem is when 'just one' becomes your automatic everyday routine. Let's not make that a habit, shall we?",
  },
  {
    id: 33,
    category: "snacks",
    message:
      "Frequent sugary snacks mean repeated sugar exposure for your teeth and extra calories in your diet. Pause before turning a craving into a routine.",
  },

  // BODY
  {
    id: 34,
    category: "body",
    message:
      "Plot twist: your body needs glucose, but it doesn't need sweets. It can get glucose from carbohydrates in everyday foods. Sugar isn't as essential as it thinks.",
  },
  {
    id: 35,
    category: "body",
    message:
      "Free sugars bring energy without the fibre and range of nutrients found in whole foods. Your body deserves more than empty calories. Raise your standards.",
  },
  {
    id: 36,
    category: "body",
    message:
      "Too much free sugar can crowd out foods that actually bring useful nutrients to the table. Your body needs more than sweetness. Feed it properly.",
  },
  {
    id: 37,
    category: "body",
    message:
      "You don't need added sugar to function. Your body can make the glucose it needs from other nutrients. Sorry, sugar. You're not that important.",
  },
  {
    id: 38,
    category: "body",
    message:
      "Free sugars include sugar added to food, plus sugars in honey, syrups and fruit juice. But the sugar inside whole fruit is different. Know what you're actually eating.",
  },
  {
    id: 39,
    category: "body",
    message:
      "WHO recommends keeping free sugars below 10% of your daily energy intake, ideally below 5% for extra benefits. That's not a lot of room for daily sugar overload.",
  },
  {
    id: 40,
    category: "body",
    message:
      "Tooth decay, excess calorie intake and increased risks of long-term health problems. A high-sugar routine can affect more than your waistline. Still think it's just about sweets?",
  },

  // SUGAR PUNS
  {
    id: 41,
    category: "body",
    message:
      "You snooze, you lose. You snack, you... well, you know. Sugary snacks can give you a quick energy boost, but a rise and fall in blood glucose can leave some people feeling sluggish afterwards. Not exactly the energy upgrade you were promised.",
  },
  {
    id: 42,
    category: "body",
    message:
      "Stressed spelled backwards is desserts. Coincidence? I think not. Stress can make you crave sweet comfort foods. But reaching for sugar every time life gets hectic won't solve what's stressing you out. Don't let a rough day turn into an everyday sugar habit.",
  },
  {
    id: 43,
    category: "weight",
    message:
      "You can't have your cake and eat it too... but you can have your cake and regret it too. Too much added sugar can contribute to weight gain and unhealthy blood fat levels. That sweet little treat isn't always so innocent.",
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