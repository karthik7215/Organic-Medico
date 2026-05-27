export const conditions = [
  {
    id: 'cold',
    nameKey: 'cold',
    descriptionKey: 'coldDesc',
    remedies: [
      {
        id: 'cold_rem1',
        titleKey: 'gingerTea',
        ingredients: ['Fresh ginger', 'Water', 'Honey'],
        instructions: [
          'Crush 1 inch of fresh ginger.',
          'Boil in 1 cup of water for 5 minutes.',
          'Strain and add 1 teaspoon of honey.',
          'Drink warm.'
        ],
        dosageKey: 'twiceDaily',
        warningKey: 'honeyWarning'
      },
      {
        id: 'cold_rem2',
        titleKey: 'steamInhalation',
        ingredients: ['Hot water', 'Eucalyptus oil (optional)'],
        instructions: [
          'Boil water in a wide bowl.',
          'Add 2-3 drops of eucalyptus oil.',
          'Cover your head with a towel and inhale the steam for 5-10 minutes.'
        ],
        dosageKey: 'asNeeded',
        warningKey: 'burnWarning'
      }
    ]
  },
  {
    id: 'cough',
    nameKey: 'cough',
    descriptionKey: 'coughDesc',
    remedies: [
      {
        id: 'cough_rem1',
        titleKey: 'honeyTurmeric',
        ingredients: ['Honey', 'Turmeric powder'],
        instructions: [
          'Mix 1 teaspoon of honey with a pinch of turmeric powder.',
          'Consume the mixture slowly.'
        ],
        dosageKey: 'thriceDaily',
        warningKey: 'honeyWarning'
      },
      {
        id: 'cough_rem2',
        titleKey: 'tulsiTea',
        ingredients: ['Fresh Tulsi (Holy Basil) leaves', 'Water'],
        instructions: [
          'Boil 7-10 Tulsi leaves in a cup of water.',
          'Let it simmer until water reduces to half.',
          'Drink while warm.'
        ],
        dosageKey: 'twiceDaily',
        warningKey: 'generalWarning'
      }
    ]
  },
  {
    id: 'headache',
    nameKey: 'headache',
    descriptionKey: 'headacheDesc',
    remedies: [
      {
        id: 'headache_rem1',
        titleKey: 'peppermintMassage',
        ingredients: ['Peppermint essential oil', 'Carrier oil (Coconut/Almond)'],
        instructions: [
          'Mix 1 drop of peppermint oil with 1 teaspoon of carrier oil.',
          'Gently massage into the temples and forehead.'
        ],
        dosageKey: 'asNeeded',
        warningKey: 'eyeWarning'
      },
      {
        id: 'headache_rem2',
        titleKey: 'gingerTea',
        ingredients: ['Fresh ginger', 'Water'],
        instructions: [
          'Boil freshly chopped ginger in water for 5 minutes.',
          'Strain and drink slowly.'
        ],
        dosageKey: 'twiceDaily',
        warningKey: 'generalWarning'
      }
    ]
  },
  {
    id: 'fever',
    nameKey: 'fever',
    descriptionKey: 'feverDesc',
    remedies: [
      {
        id: 'fever_rem1',
        titleKey: 'coldCompress',
        ingredients: ['Cold water', 'Clean cloth'],
        instructions: [
          'Soak the cloth in cold water and wring out excess.',
          'Place on the forehead, wrists, or armpits.',
          'Re-soak when the cloth becomes warm.'
        ],
        dosageKey: 'asNeeded',
        warningKey: 'feverHighWarning'
      },
      {
        id: 'fever_rem2',
        titleKey: 'corianderTea',
        ingredients: ['Coriander seeds', 'Water'],
        instructions: [
          'Boil 1 tablespoon of coriander seeds in a glass of water.',
          'Cool and strain the liquid.',
          'Drink it warm.'
        ],
        dosageKey: 'twiceDaily',
        warningKey: 'feverHighWarning'
      }
    ]
  },
  {
    id: 'acidity',
    nameKey: 'acidity',
    descriptionKey: 'acidityDesc',
    remedies: [
      {
        id: 'acidity_rem1',
        titleKey: 'coldMilk',
        ingredients: ['Cold milk'],
        instructions: [
          'Drink a small glass of plain cold milk without sugar.'
        ],
        dosageKey: 'onceDaily',
        warningKey: 'lactoseWarning'
      },
      {
        id: 'acidity_rem2',
        titleKey: 'fennelSeeds',
        ingredients: ['Fennel seeds (Saunf)', 'Water'],
        instructions: [
          'Chew 1 teaspoon of fennel seeds after meals, or',
          'Boil 1 teaspoon in a cup of water, strain, and drink.'
        ],
        dosageKey: 'afterMeals',
        warningKey: 'generalWarning'
      }
    ]
  },
  {
    id: 'sore_throat',
    nameKey: 'soreThroat',
    descriptionKey: 'soreThroatDesc',
    remedies: [
      {
        id: 'sore_throat_rem1',
        titleKey: 'saltWaterGargle',
        ingredients: ['Warm water', 'Salt'],
        instructions: [
          'Dissolve half a teaspoon of salt in a glass of warm water.',
          'Gargle the solution for 30 seconds and spit it out.',
          'Repeat several times a day.'
        ],
        dosageKey: 'thriceDaily',
        warningKey: 'swallowWarning'
      },
      {
        id: 'sore_throat_rem2',
        titleKey: 'honeyLemonTea',
        ingredients: ['Honey', 'Lemon juice', 'Warm water'],
        instructions: [
          'Mix 1 teaspoon of honey and 1 teaspoon of lemon juice in warm water.',
          'Sip slowly.'
        ],
        dosageKey: 'twiceDaily',
        warningKey: 'honeyWarning'
      }
    ]
  },
  {
    id: 'indigestion',
    nameKey: 'indigestion',
    descriptionKey: 'indigestionDesc',
    remedies: [
      {
        id: 'indigestion_rem1',
        titleKey: 'gingerLemon',
        ingredients: ['Ginger juice', 'Lemon juice', 'Salt'],
        instructions: [
          'Mix equal parts ginger juice and lemon juice.',
          'Add a pinch of salt.',
          'Consume before meals.'
        ],
        dosageKey: 'beforeMeals',
        warningKey: 'generalWarning'
      },
      {
        id: 'indigestion_rem2',
        titleKey: 'buttermilk',
        ingredients: ['Buttermilk', 'Roasted cumin powder', 'Black salt'],
        instructions: [
          'Add a pinch of roasted cumin powder and black salt to a glass of buttermilk.',
          'Drink after a heavy meal.'
        ],
        dosageKey: 'afterMeals',
        warningKey: 'generalWarning'
      }
    ]
  },
  {
    id: 'minor_burn',
    nameKey: 'minorBurn',
    descriptionKey: 'minorBurnDesc',
    remedies: [
      {
        id: 'minor_burn_rem1',
        titleKey: 'coldWater',
        ingredients: ['Running cold water'],
        instructions: [
          'Run cold (not ice) water over the burn for 10-15 minutes.',
          'Gently pat dry with a clean cloth.'
        ],
        dosageKey: 'immediate',
        warningKey: 'majorBurnWarning'
      },
      {
        id: 'minor_burn_rem2',
        titleKey: 'aloeVera',
        ingredients: ['Fresh Aloe Vera leaf'],
        instructions: [
          'Extract fresh, clear gel from an aloe vera leaf.',
          'Apply directly to the cooled burn area.',
          'Reapply as needed.'
        ],
        dosageKey: 'asNeeded',
        warningKey: 'majorBurnWarning'
      }
    ]
  },
  {
    id: 'skin_rash',
    nameKey: 'skinRash',
    descriptionKey: 'skinRashDesc',
    remedies: [
      {
        id: 'skin_rash_rem1',
        titleKey: 'oatmealBath',
        ingredients: ['Colloidal oatmeal', 'Lukewarm water'],
        instructions: [
          'Add 1 cup of colloidal oatmeal to a tub of lukewarm water.',
          'Soak the affected area for 15-20 minutes.',
          'Rinse and pat dry.'
        ],
        dosageKey: 'onceDaily',
        warningKey: 'allergyWarning'
      },
      {
        id: 'skin_rash_rem2',
        titleKey: 'coconutOil',
        ingredients: ['Virgin coconut oil'],
        instructions: [
          'Apply a thin layer of coconut oil to the rash.',
          'Leave it on to moisturize and soothe the skin.'
        ],
        dosageKey: 'twiceDaily',
        warningKey: 'generalWarning'
      }
    ]
  },
  {
    id: 'fatigue',
    nameKey: 'fatigue',
    descriptionKey: 'fatigueDesc',
    remedies: [
      {
        id: 'fatigue_rem1',
        titleKey: 'hydration',
        ingredients: ['Water', 'Lemon', 'Pinch of salt'],
        instructions: [
          'Mix lemon juice and a pinch of salt in a glass of water.',
          'Drink to replenish lost electrolytes.'
        ],
        dosageKey: 'asNeeded',
        warningKey: 'chronicFatigueWarning'
      },
      {
        id: 'fatigue_rem2',
        titleKey: 'ashwagandhaMilk',
        ingredients: ['Ashwagandha powder', 'Warm milk'],
        instructions: [
          'Mix 1/2 teaspoon of ashwagandha powder in warm milk.',
          'Drink before bedtime.'
        ],
        dosageKey: 'onceDaily',
        warningKey: 'chronicFatigueWarning'
      }
    ]
  }
];

export const symptoms = [
  { id: 'runny_nose', labelKey: 'symRunnyNose' },
  { id: 'dry_cough', labelKey: 'symDryCough' },
  { id: 'throbbing_head', labelKey: 'symThrobbingHead' },
  { id: 'high_temp', labelKey: 'symHighTemp' },
  { id: 'stomach_burning', labelKey: 'symStomachBurning' },
  { id: 'diff_swallowing', labelKey: 'symDiffSwallowing' },
  { id: 'bloating', labelKey: 'symBloating' },
  { id: 'red_skin', labelKey: 'symRedSkin' },
  { id: 'itching', labelKey: 'symItching' },
  { id: 'blisters', labelKey: 'symBlisters' },
  { id: 'weakness', labelKey: 'symWeakness' },
  { id: 'muscle_ache', labelKey: 'symMuscleAche' }
];

export const conditionSymptomMapping = {
  cold: ['runny_nose', 'dry_cough', 'throbbing_head', 'weakness'],
  cough: ['dry_cough', 'diff_swallowing', 'weakness'],
  headache: ['throbbing_head', 'weakness', 'high_temp'],
  fever: ['high_temp', 'weakness', 'muscle_ache', 'throbbing_head', 'runny_nose'],
  acidity: ['stomach_burning', 'bloating'],
  sore_throat: ['diff_swallowing', 'dry_cough', 'high_temp'],
  indigestion: ['bloating', 'stomach_burning', 'weakness'],
  minor_burn: ['red_skin', 'blisters'],
  skin_rash: ['red_skin', 'itching', 'blisters'],
  fatigue: ['weakness', 'muscle_ache', 'throbbing_head']
};

export const calculateSymptomMatch = (selectedSymptomIds) => {
  if (selectedSymptomIds.length === 0) return [];

  const results = conditions.map(condition => {
    const relatedSymptoms = conditionSymptomMapping[condition.id];
    let matches = 0;
    
    selectedSymptomIds.forEach(sym => {
      if (relatedSymptoms.includes(sym)) {
        matches += 1;
      }
    });

    // Confidence percentage logic
    // We look at both how many of the condition's symptoms are present, 
    // and how many of selected symptoms match the condition.
    const matchScore = (matches / relatedSymptoms.length) * 50 + (matches / selectedSymptomIds.length) * 50;
    
    return {
      condition,
      confidence: Math.round(matchScore)
    };
  });

  return results
    .filter(r => r.confidence > 0)
    .sort((a, b) => b.confidence - a.confidence)
    .slice(0, 3); // top 3 conditions
};
