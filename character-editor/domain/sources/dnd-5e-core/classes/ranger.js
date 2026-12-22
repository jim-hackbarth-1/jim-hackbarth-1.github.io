
export class Ranger {

    static get name() {
        return "ranger";
    }

    static get title() {
        return "Ranger";
    }

    static get htmlPath() {
        return "dnd-5e-core/classes/ranger.html";
    }

    static get hitDieSize() {
        return 10;
    }

    static get startingEquipment() {
        return `
            <ul>
                <li>(a) scale mail or (b) leather armor</li>
                <li>(a) two shortswords or (b) two simple melee weapons</li>
                <li>(a) a dungeoneer’s pack or (b) an explorer’s pack</li>
                <li>A longbow and a quiver of 20 arrows</li>
            </ul>
        `;
    }

    static get startingGold() {
        return "5d4 x 10 gp";
    }

    static getMulticlassEligibility(character) {
        const dexterity = Number(character.getAbilityScore("dexterity"));
        const wisdom = Number(character.getAbilityScore("wisdom"));
        if (dexterity >= 13 && wisdom >= 13) {
            return {
                isEligible: true,
                ineligibilityReason: null
            };
        }
        return {
            isEligible: false,
            ineligibilityReason: "Dexterity and Wisdom >= 13 required"
        };
    }

    static get subClassTitle() {
        return "Ranger Archetype";
    }

    static get subClassLevel() {
        return 3;
    }

    static get abilityScoreImprovementLevels() {
        return [4, 8, 12, 16, 19];
    }

    static getSelections(character, classIndex) {
        let selections = [];
        const level = Number(character.classes.find(c => c.value == Ranger.name).level);
        if (character.classes[0].value == Ranger.name && level >= 1) {
            let skillCount = 1;
            let skillTitle = "Skill";
            if (character.classes[0].value == Ranger.name) {
                skillCount = 3;
                skillTitle += "s";
            }
            selections.push(character.getSelection(
                character.selections, `${Ranger.name}-skills`, skillTitle, skillCount, [{ name: "skills" }]));
        }
        if (level >= 1) {
            const favoredEnemyLevel1Selection = character.getSelection(
                character.selections, `${Ranger.name}-favored-enemy-level-1`, "Favored Enemy - Level 1", 1);
            favoredEnemyLevel1Selection.hasDependentSelections = true;
            selections.push(favoredEnemyLevel1Selection);
            const favoredEnemyLevel1 = Ranger.#getFavoredEnemy(character, 1);
            if (favoredEnemyLevel1?.name == "humanoids") {
                selections.push(character.getSelection(
                    character.selections, `${Ranger.name}-favored-humanoids-level-1`, "Favored Enemy Humanoids - Level 1", 2));
            }
            selections.push(character.getSelection(
                character.selections, `${Ranger.name}-favored-terrain-level-1`, "Favored Terrain - Level 1", 1));
        }
        if (level >= 2) {
            selections.push(character.getSelection(
                character.selections, `${Ranger.name}-fighting-style`, "Fighting style", 1));
        }
        if (level >= 6) {
            const favoredEnemyLevel6Selection = character.getSelection(
                character.selections, `${Ranger.name}-favored-enemy-level-6`, "Favored Enemy - Level 6", 1);
            favoredEnemyLevel6Selection.hasDependentSelections = true;
            selections.push(favoredEnemyLevel6Selection);
            const favoredEnemyLevel6 = Ranger.#getFavoredEnemy(character, 6);
            if (favoredEnemyLevel6?.name == "humanoids") {
                selections.push(character.getSelection(
                    character.selections, `${Ranger.name}-favored-humanoids-level-6`, "Favored Enemy Humanoids - Level 6", 2));
            }
            selections.push(character.getSelection(
                character.selections, `${Ranger.name}-favored-terrain-level-6`, "Favored Terrain - Level 6", 1));
        }
        if (level >= 10) {
            selections.push(character.getSelection(
                character.selections, `${Ranger.name}-favored-terrain-level-10`, "Favored Terrain - Level 10", 1));
        }
        if (level >= 14) {
            const favoredEnemyLevel14Selection = character.getSelection(
                character.selections, `${Ranger.name}-favored-enemy-level-14`, "Favored Enemy - Level 14", 1);
            favoredEnemyLevel14Selection.hasDependentSelections = true;
            selections.push(favoredEnemyLevel14Selection);
            const favoredEnemyLevel14 = Ranger.#getFavoredEnemy(character, 14);
            if (favoredEnemyLevel14?.name == "humanoids") {
                selections.push(character.getSelection(
                    character.selections, `${Ranger.name}-favored-humanoids-level-14`, "Favored Enemy Humanoids - Level 14", 2));
            }
        }
        for (let i = 2; i <= 20; i++) {
            if (level >= i) {
                const spellCount = Ranger.#getSpellCount(i);
                if (spellCount > 0) {
                    const canReplace = (i > 2);
                    selections.push(character.getSpellSelection(i, classIndex, 0, spellCount, canReplace));
                }
            }
        }
        return selections;
    }

    static getSelectionOptions(character, classIndex, selectionName, sources) {
        if (selectionName == `${Ranger.name}-skills`) {
            return Ranger.#getSkillSelectionOptions(character, sources);
        }
        if (selectionName == `${Ranger.name}-fighting-style`) {
            const fightingStyles = [...Ranger.#fightingStyles];
            for (const fightingStyle of fightingStyles) {
                fightingStyle.html = Ranger.#getFightingStyleHtml(fightingStyle.title, fightingStyle.content);
            }
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            return character.getSelectionOptions(
                fightingStyles, selectedValues, [], "Fighting style (choose 1) ...", true);
        }
        const favoredEnemyLevels = [1, 6, 14];
        for (const level of favoredEnemyLevels) {
            if (selectionName == `${Ranger.name}-favored-enemy-level-${level}`) {
                const enemies = [...Ranger.#favoredEnemies];
                const favoredEnemies = Ranger.#getFavoredEnemies(character);
                const selectedValues = favoredEnemies.filter(fe => fe.level == level);
                const selectedElsewhere = favoredEnemies.filter(fe => fe.level != level && fe.value != "humanoids");
                return character.getSelectionOptions(
                    enemies, selectedValues, selectedElsewhere, `Favored Enemy - Level ${level} (choose 1) ...`);
            }
            if (selectionName == `${Ranger.name}-favored-humanoids-level-${level}`) {
                const humanoids = [...Ranger.#favoredEnemyHumanoids];
                const favoredHumanoids = Ranger.#getFavoredEnemyHumanoids(character);
                const selectedValues = favoredHumanoids.filter(fh => fh.level == level);
                const selectedElsewhere = favoredHumanoids.filter(fh => fh.level != level);
                return character.getSelectionOptions(
                    humanoids, selectedValues, selectedElsewhere, `Favored Enemy Humanoids - Level ${level} (choose 2) ...`);
            }
        }
        const favoredTerrainLevels = [1, 6, 10];
        for (const level of favoredTerrainLevels) {
            if (selectionName == `${Ranger.name}-favored-terrain-level-${level}`) {
                const terrains = [...Ranger.#favoredTerrains];
                const favoredTerrains = Ranger.#getFavoredTerrains(character);
                const selectedValues = favoredTerrains.filter(ft => ft.level == level);
                const selectedElsewhere = favoredTerrains.filter(ft => ft.level != level);
                return character.getSelectionOptions(
                    terrains, selectedValues, selectedElsewhere, `Favored Terrain - Level ${level} (choose 1) ...`);
            }
        }
        for (let i = 2; i <= 20; i++) {
            let selectionNames = [
                `${Ranger.name}-level-${i}-spells`,
                `${Ranger.name}-level-${i}-replaced-spell`,
                `${Ranger.name}-level-${i}-replacement-spell`
            ]
            if (selectionNames.includes(selectionName)) {
                const spellCount = Ranger.#getSpellCount(i);
                const maxSpellLevel = Ranger.#getMaxSpellLevel(i);
                return character.getSpellSelectionOptions(
                    i, classIndex, selectionName, sources, 0, spellCount, maxSpellLevel);
            }
        }
        return [];
    }

    static applyModifiers(character, classIndex, targetFilters) {
        const modifiers = [];
        const level = Number(character.classes.find(c => c.value == Ranger.name).level);

        if (level < 2) {
            character.removeSelection(`${Ranger.name}-fighting-style`);
        }
        const favoredEnemyLevels = [1, 6, 14];
        for (const favoredEnemyLevel of favoredEnemyLevels) {
            if (level < favoredEnemyLevel) {
                character.removeSelection(`${Ranger.name}-favored-enemy-level-${favoredEnemyLevel}`);
            }
            const favoredEnemy = Ranger.#getFavoredEnemy(character, favoredEnemyLevel);
            if (level < favoredEnemyLevel || favoredEnemy?.name != "humanoids") {
                character.removeSelection(`${Ranger.name}-favored-humanoids-level-${favoredEnemyLevel}`);
            }
        }
        const favoredTerrainLevels = [1, 6, 10];
        for (const favoredTerrainLevel of favoredTerrainLevels) {
            if (level < favoredTerrainLevel) {
                character.removeSelection(`${Ranger.name}-favored-terrain-level-${favoredTerrainLevel}`);
            }
        }
        for (let i = level + 1; i <= 20; i++) {
            character.removeSelection(`${Ranger.name}-level-${i}-spells`);
            character.removeSelection(`${Ranger.name}-level-${i}-replaced-spell`);
            character.removeSelection(`${Ranger.name}-level-${i}-replacement-spell`);
        }

        modifiers.push({
            name: `${Ranger.name}-spell-casting-class`,
            title: "Spell casting class",
            value: `${Ranger.name}:wisdom`,
            target: "spell-casting-class"
        });
        modifiers.push({
            name: `${Ranger.name}-multiclass-spellcaster-level`,
            title: "Multiclass spell caster level",
            value: Math.floor(level / 2),
            target: "multiclass-spellcaster-level"
        });
        modifiers.push({
            name: `${Ranger.name}-armor-proficiency-light-armor`,
            title: "Armor proficiency",
            value: "light-armor",
            target: "armor-proficiency"
        });
        modifiers.push({
            name: `${Ranger.name}-armor-proficiency-medium-armor`,
            title: "Armor proficiency",
            value: "medium-armor",
            target: "armor-proficiency"
        });
        modifiers.push({
            name: `${Ranger.name}-armor-proficiency-shield`,
            title: "Armor proficiency",
            value: "shield",
            target: "armor-proficiency"
        });
        modifiers.push({
            name: `${Ranger.name}-weapon-type-proficiency-simple-melee`,
            title: "Weapon proficiency",
            value: "simple-melee",
            target: "weapon-proficiency"
        });
        modifiers.push({
            name: `${Ranger.name}-weapon-type-proficiency-simple-ranged`,
            title: "Weapon proficiency",
            value: "simple-ranged",
            target: "weapon-proficiency"
        });
        modifiers.push({
            name: `${Ranger.name}-weapon-type-proficiency-martial-melee`,
            title: "Weapon proficiency",
            value: "martial-melee",
            target: "weapon-proficiency"
        });
        modifiers.push({
            name: `${Ranger.name}-weapon-type-proficiency-martial-ranged`,
            title: "Weapon proficiency",
            value: "martial-ranged",
            target: "weapon-proficiency"
        });

        if (character.classes[0].value == Ranger.name) {
            modifiers.push({
                name: `${Ranger.name}-saving-throw-proficiency-strength`,
                title: "Saving throw proficiency",
                value: "strength",
                target: "saving-throw-proficiency"
            });
            modifiers.push({
                name: `${Ranger.name}-saving-throw-proficiency-dexterity`,
                title: "Saving throw proficiency",
                value: "dexterity",
                target: "saving-throw-proficiency"
            }); 
        }

        const skillProficiencies = character.selections.find(s => s.name == `${Ranger.name}-skills`)?.values ?? [];
        for (const skillProficiency of skillProficiencies) {
            if (skillProficiency.value) {
                modifiers.push({
                    name: `${Ranger.name}-skill-proficiency-${skillProficiency.value}`,
                    title: "Skill proficiency",
                    value: skillProficiency.value,
                    target: "skill-proficiency"
                });
            }
        }

        let fightingStyle = null;
        const fightingStyles = character.selections.find(o => o.name == `${Ranger.name}-fighting-style`)?.values ?? [];
        if (fightingStyles.length > 0) {
            fightingStyle = fightingStyles[0];
        }
        if (fightingStyle?.value == "archery") {
            modifiers.push({
                name: `${Ranger.name}-fighting-style-${fightingStyle.value}-attack-bonus`,
                target: "to-hit",
                value: 2,
                title: `Fighting style - ${fightingStyle.text}`,
                conditions: [
                    {
                        name: "weapon-type",
                        values: ["simple-ranged", "martial-ranged"]
                    }
                ]
            });
        }
        if (fightingStyle?.value == "defense") {
            const armorTypes = ["light-armor", "medium-armor", "heavy-armor"];
            const hasArmor = character.equipment.some(e =>
                e.isEquipped
                && e.properties
                && e.properties.some(p => p.name == "armor-type" && armorTypes.includes(p.value)));
            if (hasArmor) {
                modifiers.push({
                    name: `${Ranger.name}-fighting-style-${fightingStyle.value}-armor-class-bonus`,
                    target: "armor-class",
                    value: 1,
                    title: `Fighting style - ${fightingStyle.text}`
                });
            }
        }
        if (fightingStyle?.value == "two-weapon-fighting") {
            modifiers.push({
                name: `${Ranger.name}-fighting-style-${fightingStyle.value}-off-hand-damage-bonus`,
                target: "off-hand-ability-modifier-damage",
                value: true,
                title: `Fighting style - ${fightingStyle.text}`
            });
        }

        const languages = Ranger.#getFavoredLanguages(character);
        for (const language of languages) {
            modifiers.push({
                name: `${Ranger.name}-language-${language.value}`,
                title: "Language",
                value: language,
                target: "language"
            });
        }

        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `class-${classIndex}`;
                modifier.sourcePropertyValue = Ranger.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, classIndex) {
        const tempFeatures = [];
        const level = Number(character.classes.find(c => c.value == Ranger.name).level);

        // Favored Enemy
        const favoredEnemyDisplayList = Ranger.#getFavoredEnemyDisplayList(character);
        if (level >= 1 && favoredEnemyDisplayList) {
            let favoredEnemyHtml = `
                <p>
                    You have significant experience studying, tracking, hunting, and even talking to the following favored enemies:
                    ${favoredEnemyDisplayList}
                </p>
                <p>
                    You have advantage on Wisdom (Survival) checks to track your favored enemies, as well as on Intelligence checks to recall information about them.
                </p>
            `;
            tempFeatures.push(
                character.getFeatureCard(`${Ranger.name}-favored-enemy`, "Favored Enemy", favoredEnemyHtml));
        }

        // Natural Explorer
        const favoredTerrainDisplayList = Ranger.#getFavoredTerrainDisplayList(character);
        if (level >= 1 && favoredTerrainDisplayList) {
            let naturalExplorerHtml = `
                <p>
                    You are particularly adept at traveling and surviving in the following favored terrain:
                    ${favoredTerrainDisplayList}
                </p>
                <p>
                    When you make an Intelligence or Wisdom check related to your favored terrain, your proficiency bonus is doubled if you are using a skill that you’re proficient in.
                </p>
                <p>
                    While traveling for an hour or more in your favored terrain, you gain the following benefits:
                    <ul>
                        <li>Difficult terrain doesn’t slow your group’s travel.</li>
                        <li>Your group can’t become lost except by magical means.</li>
                        <li>Even when you are engaged in another activity while traveling (such as foraging, navigating, or tracking), you remain alert to danger.</li>
                        <li>If you are traveling alone, you can move stealthily at a normal pace.</li>
                        <li>When you forage, you find twice as much food as you normally would.</li>
                        <li>While tracking other creatures, you also learn their exact number, their sizes, and how long ago they passed through the area.</li>
                    </ul>
                </p>
            `;
            tempFeatures.push(
                character.getFeatureCard(`${Ranger.name}-natural-explorer`, "Natural Explorer", naturalExplorerHtml));
        }
        
        // Fighting Style
        if (level >= 2) {
            let fightingStyle = null;
            const fightingStyles = character.selections.find(o => o.name == `${Ranger.name}-fighting-style`)?.values ?? [];
            if (fightingStyles.length > 0) {
                fightingStyle = fightingStyles[0];
            }
            if (fightingStyle) {
                const fightingStyleTitle = `Fighting style - ${fightingStyle.text}`
                const fightingStyleHtml = `<p>${Ranger.#fightingStyles.find(fs => fs.name == fightingStyle.value).content}</p>`;
                tempFeatures.push(
                    character.getFeatureCard(`${Ranger.name}-fighting-style`, fightingStyleTitle, fightingStyleHtml));
            }
        }

        // Primeval Awareness
        if (level >= 3) {
            const primevalAwarenessHtml = `
                <p>
                    You can use your action and expend one ranger spell slot to focus your awareness on the region around you. For 1 minute per level of the spell slot you expend, you can sense whether the following types of creatures are present within 1 mile of you (or within up to 6 miles if you are in your favored terrain): aberrations, celestials, dragons, elementals, fey, fiends, and undead. This feature doesn’t reveal the creatures’ location or number.
                </p>
            `;
            tempFeatures.push(
                character.getFeatureCard(`${Ranger.name}-primeval-awareness`, "Primeval Awareness", primevalAwarenessHtml));
        }
        
        // Extra Attack
        if (level >= 5) {
            const extraAttackHtml = `
                <p>
                    You can attack twice, instead of once, whenever you take the Attack action on your turn.
                </p>
            `;
            tempFeatures.push(
                character.getFeatureCard(`${Ranger.name}-extra-attack`, "Extra Attack", extraAttackHtml));
        }

        // Land’s Stride
        if (level >= 8) {
            const landsStrideHtml = `
                <p>
                    Moving through nonmagical difficult terrain costs you no extra movement. You can also pass through nonmagical plants without being slowed by them and without taking damage from them if they have thorns, spines, or a similar hazard.
                </p>
            `;
            tempFeatures.push(
                character.getFeatureCard(`${Ranger.name}-lands-stride`, "Land’s Stride", landsStrideHtml));
        }

        // Hide in Plain Sight
        if (level >= 10) {
            const hideInPlainSightHtml = `
                <p>
                    You can spend 1 minute creating camouflage for yourself. You must have access to fresh mud, dirt, plants, soot, and other naturally occurring materials with which to create your camouflage.
                </p>
                <p>
                    Once you are camouflaged in this way, you can try to hide by pressing yourself up against a solid surface, such as a tree or wall, that is at least as tall and wide as you are. You gain a +10 bonus to Dexterity (Stealth) checks as long as you remain there without moving or taking actions. Once you move or take an action or a reaction, you must camouflage yourself again to gain this benefit.
                </p>
            `;
            tempFeatures.push(
                character.getFeatureCard(`${Ranger.name}-hide-in-plain-sight`, "Hide in Plain Sight", hideInPlainSightHtml));
        }

        // Vanish
        if (level >= 14) {
            const vanishHtml = `
                <p>
                    You can use the Hide action as a bonus action on your turn. Also, you can’t be tracked by nonmagical means, unless you choose to leave a trail.
                </p>
            `;
            tempFeatures.push(
                character.getFeatureCard(`${Ranger.name}-vanish`, "Vanish", vanishHtml));
        }

        // Feral Senses
        if (level >= 18) {
            const feralSensesHtml = `
                <p>
                    You gain preternatural senses that help you fight creatures you can’t see. When you attack a creature you can’t see, your inability to see it doesn’t impose disadvantage on your attack rolls against it.
                </p>
                <p>
                    You are also aware of the location of any invisible creature within 30 feet of you, provided that the creature isn’t hidden from you and you aren’t blinded or deafened.
                </p>
            `;
            tempFeatures.push(
                character.getFeatureCard(`${Ranger.name}-feral-senses`, "Feral Senses", feralSensesHtml));
        }

        // Foe Slayer
        if (level >= 20) {
            const foeSlayerHtml = `
                <p>
                    You become an unparalleled hunter of your enemies. Once on each of your turns, you can add your Wisdom modifier to the attack roll or the damage roll of an attack you make against one of your favored enemies. You can choose to use this feature before or after the roll, but before any effects of the roll are applied.
                </p>
            `;
            tempFeatures.push(
                character.getFeatureCard(`${Ranger.name}-foe-slayer`, "Foe Slayer", foeSlayerHtml));
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `class-${classIndex}`;
            feature.sourcePropertyValue = Ranger.name;
            feature.cardSource = Ranger.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {
        const spellSelectionInfo = character.getSpellSelectionInfo(Ranger.name);
        const replacedSpells = spellSelectionInfo.filter(i => i.isReplacedSpellSelection).map(i => i.spell.value);
        const selectedSpells = spellSelectionInfo
            .filter(i => !i.isReplacedSpellSelection && !replacedSpells.includes(i.spell.value))
            .map(i => i.spell.value);
        for (const spell of selectedSpells) {
            spells.push(spell);
        }
    }

    static getSpellCastingInfo(character, allSpells) {
        const level = Number(character.classes.find(c => c.value == Ranger.name).level);
        if (level < 2) {
            return null;
        }
        const isMultiClassSpellCaster = character.isMultiClassSpellCaster();
        let maxSpellLevel = 1;
        if (isMultiClassSpellCaster) {
            maxSpellLevel = character.getMultiClassMaxSpellLevel();
        }
        else {
            maxSpellLevel = Ranger.#getMaxSpellLevel(level);
        }
        const spellSelectionInfo = character.getSpellSelectionInfo(Ranger.name);
        const replacedSpells = spellSelectionInfo.filter(i => i.isReplacedSpellSelection).map(i => i.spell.value);
        let selectedSpells = spellSelectionInfo
            .filter(i => !i.isReplacedSpellSelection && !replacedSpells.includes(i.spell.value))
            .map(i => i.spell.value);
        selectedSpells = allSpells.filter(s => selectedSpells.includes(s.name));
        const spellLevels = [];
        for (let i = 1; i <= maxSpellLevel; i++) {
            let spellLevelSlots = 0;
            if (isMultiClassSpellCaster) {
                spellLevelSlots = character.getMulticlassSpellSlotsForSpellLevel(i);
            }
            else {
                spellLevelSlots = Ranger.#getSlotsForSpellLevel(level, i);
            }
            const levelSpells = selectedSpells.filter(s => s.level == i).map(s => ({ title: s.title, alwaysPrepared: true }));
            spellLevels.push({
                level: i,
                slots: spellLevelSlots,
                spells: levelSpells
            });
        }
        return {
            title: `${Ranger.title} spells`,
            prepareSpells: false,
            spellLevels: spellLevels
        };
    }

    static #skillProficiencies = [
        { name: "animal-handling", title: "Animal Handling", ability: "wisdom" },
        { name: "athletics", title: "Athletics", ability: "strength" },
        { name: "insight", title: "Insight", ability: "wisdom" },
        { name: "investigation", title: "Investigation", ability: "intelligence" },
        { name: "nature", title: "Nature", ability: "intelligence" },
        { name: "perception", title: "Perception", ability: "wisdom" },
        { name: "stealth", title: "Stealth", ability: "dexterity" },
        { name: "survival", title: "Survival", ability: "wisdom" }
    ];

    static #fightingStyles = [
        { name: "archery", title: "Archery", content: "You gain a +2 bonus to attack rolls you make with ranged weapons." },
        { name: "defense", title: "Defense", content: "While you are wearing armor, you gain a +1 bonus to AC." },
        { name: "dueling", title: "Dueling", content: "When you are wielding a melee weapon in one hand and no other weapons, you gain a +2 bonus to damage rolls with that weapon." },
        { name: "two-weapon-fighting", title: "Two-Weapon Fighting", content: "When you engage in two-weapon fighting, you can add your ability modifier to the damage of the second attack." }
    ];

    static #favoredEnemies = [
        { name: "aberrations", title: "Aberrations" },
        { name: "beasts", title: "Beasts" },
        { name: "celestials", title: "Celestials", language: "celestial" },
        { name: "constructs", title: "Constructs" },
        { name: "dragons", title: "Dragons", language: "draconic" },
        { name: "elementals", title: "Elementals", language: "primordial" },
        { name: "fey", title: "Fey", language: "sylvan" },
        { name: "fiends", title: "Fiends" },
        { name: "giants", title: "Giants", language: "giant" },
        { name: "humanoids", title: "Humanoids" },
        { name: "monstrosities", title: "Monstrosities" },
        { name: "oozes", title: "Oozes" },
        { name: "plants", title: "Plants" },
        { name: "undead", title: "Undead" }
    ];

    static #favoredEnemyHumanoids = [
        { name: "aarakocra", title: "Aarakocra", language: "primordial" },
        { name: "bugbear", title: "Bugbear", language: "goblin" },
        { name: "bullywug", title: "Bullywug", language: "bullywug" },
        { name: "dragonborn", title: "Dragonborn", language: "draconic" },
        { name: "duergar", title: "Duergar", language: "dwarvish" },
        { name: "dwarf", title: "Dwarf", language: "dwarvish" },
        { name: "elf", title: "Elf", language: "elvish" },
        { name: "githyanki", title: "Githyanki", language: "gith" },
        { name: "githzerai", title: "Githzerai", language: "gith" },
        { name: "gnoll", title: "Gnoll", language: "gnoll" },
        { name: "gnome", title: "Gnome", language: "gnomish" },
        { name: "goblin", title: "Goblin", language: "goblin" },
        { name: "grimlock", title: "Grimlock", language: "undercommon" },
        { name: "half-dragon", title: "Half-dragon", language: "draconic" },
        { name: "half-elf", title: "Half-elf", language: "elvish" },
        { name: "half-orc", title: "Half-orc", language: "orc" },
        { name: "halfling", title: "Halfling", language: "halfling" },
        { name: "hobgoblin", title: "Hobgoblin", language: "goblin" },
        { name: "human", title: "Human" },
        { name: "jackalwere", title: "Jackalwere" },
        { name: "kenku", title: "Kenku" },
        { name: "kobold", title: "Kobold", language: "draconic" },
        { name: "kuo-toa", title: "Kuo-toa", language: "undercommon" },
        { name: "lizardfolk", title: "Lizardfolk", language: "draconic" },
        { name: "lycanthrope", title: "Lycanthrope" },
        { name: "merfolk", title: "Merfolk", language: "primordial" },
        { name: "orc", title: "Orc", language: "orc" },
        { name: "quaggoth", title: "Quaggoth", language: "undercommon" },
        { name: "sahuagin", title: "Sahuagin", language: "sahuagin" },
        { name: "thri-kreen", title: "Thri-kreen", language: "thri-kreen" },
        { name: "tiefling", title: "Tiefling" },
        { name: "troglodyte", title: "Troglodyte", language: "troglodyte" }
    ];

    static #favoredTerrains = [
        { name: "arctic", title: "Arctic" },
        { name: "coast", title: "Coast" },
        { name: "desert", title: "Desert" },
        { name: "forest", title: "Forest" },
        { name: "grassland", title: "Grassland" },
        { name: "mountain", title: "Mountain" },
        { name: "swamp", title: "Swamp" },
        { name: "underdark", title: "Underdark" }
    ];

    static #getSkillSelectionOptions(character, sources) {
        const rangerSkills = ["animal-handling", "athletics", "insight", "investigation", "nature", "perception", "stealth", "survival"];
        let skills = [...sources.find(s => s.name == "skills").options];
        skills = skills.filter(s => rangerSkills.includes(s.name));
        for (const skill of skills) {
            skill.data = skill.ability;
        }
        const selectedValues = character.selections.find(s => s.name == `${Ranger.name}-skills`)?.values ?? [];
        const selectedElsewhere = character.modifiers
            .filter(m => m.target == "skill-proficiency" && !selectedValues.some(sv => sv.value == m.value))
            .map(m => m.value);
        let skillTitle = "Skill (choose 1) ...";
        if (character.classes[0].value == Ranger.name) {
            skillTitle = "Skills (choose 3) ...";
        }
        const options = character.getSelectionOptions(skills, selectedValues, selectedElsewhere, skillTitle);
        for (const option of options) {
            option.noteText = option.data;
        }
        return options;
    }

    static #getFightingStyleHtml(title, content) {
        return `
            <div class="dnd-5e-content">
                <link rel="stylesheet" type="text/css" href="./domain/sources/dnd-5e-core/dnd-5e-core.css">
                <h3>${title}</h3>
                <hr/>
                <div class="content">
                    <p>${content}</p>
                </div>
            </div>
        `;
    }

    static #getFavoredEnemy(character, level) {
        let favoredEnemy = null;
        const values = character.selections.find(s => s.name == `${Ranger.name}-favored-enemy-level-${level}`)?.values ?? [];
        if (values.length > 0 && values[0].value) {
            favoredEnemy = Ranger.#favoredEnemies.find(fe => fe.name == values[0].value);
        }
        return favoredEnemy;
    }

    static #getFavoredEnemies(character) {
        const favoredEnemyLevels = [1, 6, 14];
        const favoredEnemies = [];
        for (const level of favoredEnemyLevels) {
            const selections = character.selections.find(s => s.name == `${Ranger.name}-favored-enemy-level-${level}`)?.values ?? [];
            for (const selection of selections) {
                if (selection.value) {
                    const favoredEnemy = selection;
                    favoredEnemy.level = level;
                    favoredEnemies.push(favoredEnemy);
                }
            }
        }
        return favoredEnemies;
    }

    static #getFavoredEnemyHumanoids(character) {
        const favoredEnemyLevels = [1, 6, 14];
        const favoredHumanoids = [];
        for (const level of favoredEnemyLevels) {
            const selections = character.selections.find(s => s.name == `${Ranger.name}-favored-humanoids-level-${level}`)?.values ?? [];
            for (const selection of selections) {
                if (selection.value) {
                    const favoredHumanoid = selection;
                    favoredHumanoid.level = level;
                    favoredHumanoids.push(favoredHumanoid);
                }
            }
        }
        return favoredHumanoids;
    }

    static #getFavoredTerrains(character) {
        const favoredTerrainLevels = [1, 6, 10];
        const favoredTerrains = [];
        for (const level of favoredTerrainLevels) {
            const selections = character.selections.find(s => s.name == `${Ranger.name}-favored-terrain-level-${level}`)?.values ?? [];
            for (const selection of selections) {
                if (selection.value) {
                    const favoredTerrain = selection;
                    favoredTerrain.level = level;
                    favoredTerrains.push(favoredTerrain);
                }
            }
        }
        return favoredTerrains;
    }

    static #getFavoredEnemyDisplayList(character) {
        const favoredEnemyLevels = [1, 6, 14];
        const favoredEnemies = [];
        for (const level of favoredEnemyLevels) {
            let selections = character.selections.find(s => s.name == `${Ranger.name}-favored-enemy-level-${level}`)?.values ?? [];
            for (const selection of selections) {
                if (selection.value && selection.value != "humanoids") {
                    favoredEnemies.push(selection.text);
                }
            }
            selections = character.selections.find(s => s.name == `${Ranger.name}-favored-humanoids-level-${level}`)?.values ?? [];
            for (const selection of selections) {
                if (selection.value) {
                    favoredEnemies.push(selection.text);
                }
            }
        }
        if (favoredEnemies.length == 0) {
            return null;
        }
        return `<ul><li>${favoredEnemies.join("</li><li>")}</li></ul>`
    }

    static #getFavoredTerrainDisplayList(character) {
        const favoredTerrainLevels = [1, 6, 10];
        const favoredTerrains = [];
        for (const level of favoredTerrainLevels) {
            const selections = character.selections.find(s => s.name == `${Ranger.name}-favored-terrain-level-${level}`)?.values ?? [];
            for (const selection of selections) {
                if (selection.value) {
                    favoredTerrains.push(selection.text);
                }
            }
        }
        if (favoredTerrains.length == 0) {
            return null;
        }
        return `<ul><li>${favoredTerrains.join("</li><li>")}</li></ul>`
    }

    static #getFavoredLanguages(character) {
        const favoredEnemyLevels = [1, 6, 14];
        const favoredLanguages = [];
        for (const level of favoredEnemyLevels) {
            let selections = character.selections.find(s => s.name == `${Ranger.name}-favored-enemy-level-${level}`)?.values ?? [];
            for (const selection of selections) {
                const favoredEnemy = Ranger.#favoredEnemies.find(fe => fe.name == selection.value);
                if (favoredEnemy?.language) {
                    favoredLanguages.push(favoredEnemy?.language);
                }
                if (favoredEnemy?.name == "fiends") {
                    favoredLanguages.push("abyssal");
                    favoredLanguages.push("infernal")
                }
            }
            selections = character.selections.find(s => s.name == `${Ranger.name}-favored-humanoids-level-${level}`)?.values ?? [];
            for (const selection of selections) {
                const favoredHumanoid = Ranger.#favoredEnemyHumanoids.find(fh => fh.name == selection.value);
                if (favoredHumanoid.language) {
                    favoredLanguages.push(favoredHumanoid.language);
                }
            }
        }
        return favoredLanguages.map(l => ({ value: l, text: l.charAt(0).toUpperCase() + l.slice(1) }));
    }

    static #getSpellCount(level) {
        if ([3, 5, 7, 9, 11, 13, 15, 17, 19].includes(level)) {
            return 1;
        }
        if ([2].includes(level)) {
            return 2;
        }
        return 0;
    }

    static #getMaxSpellLevel(level) {
        const slot = Ranger.spellSlots.find(ss => ss.level == level);
        if (slot) {
            return Math.max(...slot.spellLevels.map(sl => Number(sl.spellLevel)));
        }
        return 1;
    }

    static #spellSlots;
    static get spellSlots() {
        if (!Ranger.#spellSlots) {
            const spellSlots = [];
            spellSlots.push(Ranger.#addSpellLevel(1, []));
            spellSlots.push(Ranger.#addSpellLevel(2, [2]));
            spellSlots.push(Ranger.#addSpellLevel(3, [3]));
            spellSlots.push(Ranger.#addSpellLevel(4, [3]));
            spellSlots.push(Ranger.#addSpellLevel(5, [4, 2]));
            spellSlots.push(Ranger.#addSpellLevel(6, [4, 2]));
            spellSlots.push(Ranger.#addSpellLevel(7, [4, 3]));
            spellSlots.push(Ranger.#addSpellLevel(8, [4, 3]));
            spellSlots.push(Ranger.#addSpellLevel(9, [4, 3, 2]));
            spellSlots.push(Ranger.#addSpellLevel(10, [4, 3, 2]));
            spellSlots.push(Ranger.#addSpellLevel(11, [4, 3, 3]));
            spellSlots.push(Ranger.#addSpellLevel(12, [4, 3, 3]));
            spellSlots.push(Ranger.#addSpellLevel(13, [4, 3, 3, 1]));
            spellSlots.push(Ranger.#addSpellLevel(14, [4, 3, 3, 1]));
            spellSlots.push(Ranger.#addSpellLevel(15, [4, 3, 3, 2]));
            spellSlots.push(Ranger.#addSpellLevel(16, [4, 3, 3, 2]));
            spellSlots.push(Ranger.#addSpellLevel(17, [4, 3, 3, 3, 1]));
            spellSlots.push(Ranger.#addSpellLevel(18, [4, 3, 3, 3, 1]));
            spellSlots.push(Ranger.#addSpellLevel(19, [4, 3, 3, 3, 2]));
            spellSlots.push(Ranger.#addSpellLevel(20, [4, 3, 3, 3, 2]));
            Ranger.#spellSlots = spellSlots;
        }
        return Ranger.#spellSlots;
    }

    static #addSpellLevel(level, spellLevelsIn) {
        const spellLevels = [];
        for (let i = 0; i < spellLevelsIn.length; i++) {
            spellLevels.push({
                spellLevel: i + 1,
                slots: spellLevelsIn[i]
            })
        }
        return {
            level: level,
            spellLevels: spellLevels
        };
    }

    static #getSlotsForSpellLevel(level, spellLevel) {
        const slot = Ranger.spellSlots.find(ss => ss.level == level);
        if (slot) {
            return slot.spellLevels.find(sl => sl.spellLevel == spellLevel)?.slots ?? 0;
        }
        return 0;
    }

}
