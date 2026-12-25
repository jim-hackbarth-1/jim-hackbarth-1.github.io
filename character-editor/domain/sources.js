
import { DnD5ESource } from "./sources/dnd-5e-core/dnd-5e-core-source.js";
import { LandsOfAedunSource } from "./sources/lands-of-aedun/lands-of-aedun-source.js";

export class Sources {

    static #sources = [
        DnD5ESource,
        LandsOfAedunSource
    ];
    static getSources() {
        return Sources.#sources;
    }

    static #allRaces;
    static getRaces(sources) {
        if (!Sources.#allRaces) {
            Sources.#allRaces = Sources.#loadSources("getRaces", "race");
        }
        return Sources.#allRaces.filter(r => sources.includes(r.source.name));
    }

    static async getRaceHtml(sources, race) {
        const basePath = "./domain/sources";
        const raceModel = Sources.getRaces(sources).find(r => r.name == race);
        if (raceModel.html) {
            return raceModel.html;
        }
        const html = await Sources.#getHtml(basePath, raceModel.htmlPath)
        return html ?? "";
    }

    static #allSubRaces;
    static getSubRaces(sources, race) {
        if (!Sources.#allSubRaces) {
            Sources.#allSubRaces = Sources.#loadSources("getSubRaces", "sub-race");
        }
        return Sources.#allSubRaces.filter(sr => sources.includes(sr.source.name) && sr.race == race);
    }

    static async getSubRaceHtml(sources, race, subRace) {
        const basePath = "./domain/sources";
        const subRaceModel = Sources.getSubRaces(sources, race).find(sr => sr.name == subRace);
        if (subRaceModel.html) {
            return subRaceModel.html;
        }
        const html = await Sources.#getHtml(basePath, subRaceModel.htmlPath)
        return html ?? "";
    }

    static #allClasses;
    static getClasses(sources) {
        if (!Sources.#allClasses) {
            Sources.#allClasses = Sources.#loadSources("getClasses", "class");
        }
        return Sources.#allClasses.filter(c => sources.includes(c.source.name));
    }

    static async getClassHtml(sources, className) {
        const basePath = "./domain/sources";
        const classModel = Sources.getClasses(sources).find(c => c.name == className);
        if (classModel.html) {
            return classModel.html;
        }
        const html = await Sources.#getHtml(basePath, classModel.htmlPath)
        return html ?? "";
    }

    static #allSubClasses;
    static getSubClasses(sources, className) {
        if (!Sources.#allSubClasses) {
            Sources.#allSubClasses = Sources.#loadSources("getSubClasses", "sub-class");
        }
        return Sources.#allSubClasses.filter(sc => sources.includes(sc.source.name) && sc.className == className);
    }

    static async getSubClassHtml(sources, className, subClass) {
        const basePath = "./domain/sources";
        const subClassModel = Sources.getSubClasses(sources, className).find(sc => sc.name == subClass);
        if (subClassModel.html) {
            return subClassModel.html;
        }
        const html = await Sources.#getHtml(basePath, subClassModel.htmlPath)
        return html ?? "";
    }

    static #allFeats;
    static getFeats(sources) {
        if (!Sources.#allFeats) {
            Sources.#allFeats = Sources.#loadSources("getFeats", "feat");
        }
        return Sources.#allFeats.filter(f => sources.includes(f.source.name));
    }

    static async getFeatHtml(sources, feat) {
        const basePath = "./domain/sources";
        const featModel = Sources.getFeats(sources).find(f => f.name == feat);
        if (featModel.html) {
            return featModel.html;
        }
        const html = await Sources.#getHtml(basePath, featModel.htmlPath)
        return html ?? "";
    }

    static #allAbilities = [
        { name: "strength", title: "Strength" },
        { name: "intelligence", title: "Intelligence" },
        { name: "wisdom", title: "Wisdom" },
        { name: "dexterity", title: "Dexterity" },
        { name: "constitution", title: "Constitution" },
        { name: "charisma", title: "Charisma" }
    ];
    static getAbilities() {
        return Sources.#allAbilities;
    }

    static #allAlignments = [
        { name: "lawful-good", title: "Lawful Good", html: "<p style='font-family: Calibri, sans-serif;'>Lawful Good creatures can be counted on to do the right thing as expected by society. Gold dragons, paladins, and most dwarves are lawful good.</p>" },
        { name: "neutral-good", title: "Neutral Good", html: "<p style='font-family: Calibri, sans-serif;'>Neutral Good folk do the best they can to help others according to their needs. Many celestials, some cloud giants, and most gnomes are neutral good.</p>" },
        { name: "chaotic-good", title: "Chaotic Good", html: "<p style='font-family: Calibri, sans-serif;'>Chaotic good creatures act as their conscience directs, with little regard for what others expect. Copper dragons, many elves, and unicorns are chaotic good.</p>" },
        { name: "lawful-neutral", title: "Lawful Neutral", html: "<p style='font-family: Calibri, sans-serif;'>Lawful neutral individuals act in accordance with law, tradition, or peronsal codes. Many monks and some wizards are lawful neutral.</p>" },
        { name: "neutral", title: "Neutral", html: "<p style='font-family: Calibri, sans-serif;'>Neutral is the alignment of those who prefer to steer clear of moral questions and don't take sides, doing what seems best at the time. Lizardfolk, most druids, and many humans are neutral.</p>" },
        { name: "chaotic-neutral", title: "Chaotic Neutral", html: "<p style='font-family: Calibri, sans-serif;'>Chaotic neutral creatures follow their whims, holding their personal freedom above all else. Many barbarians and rogues, and some bards, are chaotic neutral.</p>" },
        { name: "lawful-evil", title: "Lawful Evil", html: "<p style='font-family: Calibri, sans-serif;'>Lawful evil creatures methodically take what they want, within the limits of a code of tradition, loyalty, or order. Devils, blue dragons, and hobgoblins are lawful evil.</p>" },
        { name: "neutral-evil", title: "Neutral Evil", html: "<p style='font-family: Calibri, sans-serif;'>Neutral evil is the alignment of those who do whatever they can get away with, without compassion or qualms. Many drow, some cloud giants, and yugoloths are neutral evil.</p>" },
        { name: "chaotic-evil", title: "Chaotic Evil", html: "<p style='font-family: Calibri, sans-serif;'>Chaotic evil creatures act with arbitrary violence, spurred by their greed, hatred, or bloodlust. Demons, red dragons, and orcs are chaotic evil.</p>" }
    ];
    static getAlignments() {
        return Sources.#allAlignments;
    }

    static #allBackgrounds;
    static getBackgrounds(sources) {
        if (!Sources.#allBackgrounds) {
            Sources.#allBackgrounds = Sources.#loadSources("getBackgrounds", "background");
        }
        return Sources.#allBackgrounds.filter(b => sources.includes(b.source.name));
    }

    static async getBackgroundHtml(sources, background) {
        const basePath = "./domain/sources";
        const backgroundModel = Sources.getBackgrounds(sources).find(b => b.name == background);
        if (backgroundModel.html) {
            return backgroundModel.html;
        }
        const html = await Sources.#getHtml(basePath, backgroundModel.htmlPath)
        return html ?? "";
    }

    static #equipmentCategories = [
        { name: "armor", title: "Armor" },
        { name: "armor-magical", title: "Armor, Magical" },
        { name: "potions", title: "Potions" },
        { name: "rings", title: "Rings" },
        { name: "spell-foci", title: "Spell Foci" },
        { name: "spell-foci-magical", title: "Spell Foci, Magical" },
        { name: "scrolls", title: "Scrolls" },
        { name: "weapons", title: "Weapons" },
        { name: "weapons-magical", title: "Weapons, Magical" },
        { name: "wondrous-items", title: "Wondrous Items" },
        { name: "adventuring-gear", title: "Adventuring Gear" },
        { name: "tools", title: "Tools" },
        { name: "mounts-and-vehicles", title: "Mounts and Vehicles" }
    ];
    static getEquipmentCategories() {
        return Sources.#equipmentCategories;
    }

    static #allEquipment;
    static getEquipment(sources, category) {
        if (!Sources.#allEquipment) {
            Sources.#allEquipment = Sources.#loadSources("getEquipment", "equipment");
        }
        let results = Sources.#allEquipment.filter(ei => sources.includes(ei.source.name));
        if (category) {
            results = results.filter(e => e.category == category);
        }
        return results;
    }

    static async getEquipmentHtml(sources, name) {
        const basePath = "./domain/sources";
        const equipmentModel = Sources.getEquipment(sources).find(e => e.name == name);
        if (equipmentModel.html) {
            return equipmentModel.html;
        }
        const html = await Sources.#getHtml(basePath, equipmentModel.htmlPath)
        return html ?? "";
    }

    static #allLanguages;
    static getLanguages(sources) {
        if (!Sources.#allLanguages) {
            Sources.#allLanguages = Sources.#loadSources("getLanguages", "language");
        }
        return Sources.#allLanguages.filter(l => sources.includes(l.source.name));
    }

    static #allEthnicities;
    static getEthnicities(sources) {
        if (!Sources.#allEthnicities) {
            Sources.#allEthnicities = Sources.#loadSources("getEthnicities", "ethnicity");
        }
        return Sources.#allEthnicities.filter(l => sources.includes(l.source.name));
    }

    static #skills = [
        { name:"acrobatics", title:"Acrobatics", ability:"dexterity" },
        { name: "animal-handling", title: "Animal Handling", ability: "wisdom" },
        { name: "arcana", title: "Arcana", ability: "intelligence" },
        { name: "athletics", title: "Athletics", ability: "strength" },
        { name: "deception", title: "Deception", ability: "charisma" },
        { name: "history", title: "History", ability: "intelligence" },
        { name: "insight", title: "Insight", ability: "wisdom" },
        { name: "intimidation", title: "Intimidation", ability: "charisma" },
        { name: "investigation", title: "Investigation", ability: "intelligence" },
        { name: "medicine", title: "Medicine", ability: "wisdom" },
        { name: "nature", title: "Nature", ability: "intelligence" },
        { name: "perception", title: "Perception", ability: "wisdom" },
        { name: "performance", title: "Performance", ability: "charisma" },
        { name: "persuasion", title: "Persuasion", ability: "charisma" },
        { name: "religion", title: "Religion", ability: "intelligence" },
        { name: "sleight-of-hand", title: "Sleight of Hand", ability: "dexterity" },
        { name: "stealth", title: "Stealth", ability: "dexterity" },
        { name: "survival", title: "Survival", ability: "wisdom" }     
    ];
    static getSkills() {
        return Sources.#skills;
    }

    static #allSpells;
    static getSpells(sources) {
        if (!Sources.#allSpells) {
            Sources.#allSpells = Sources.#loadSources("getSpells", "spell");
        }
        return Sources.#allSpells.filter(s => sources.includes(s.source.name));
    }

    static async getSpellHtml(sources, spell) {
        const basePath = "./domain/sources";
        const spellModel = Sources.getSpells(sources).find(s => s.name == spell);
        if (spellModel.html) {
            return spellModel.html;
        }
        const html = await Sources.#getHtml(basePath, spellModel.htmlPath)
        return html ?? "";
    }

    static updateCharacterSources(character, sources) {      
        if (character.race?.value && !Sources.getRaces(sources).some(r => r.name == character.race?.value)) {
            Sources.updateCharacterRace(character, null);
        }
        if (character.subRace?.value && !Sources.getSubRaces(sources, character.race?.value).some(sr => sr.name == character.subRace?.value)) {
            Sources.updateCharacterSubRace(character, null);
        }
        const classes = Sources.getClasses(sources);
        const feats = Sources.getFeats(sources).map(f => f.name);
        for (let i = character.classes.length - 1; i >= 0; i--) {
            const characterClass = character.classes[i];
            const subClasses = Sources.getSubClasses(sources, characterClass.value);
            if (characterClass.subClass?.value && !subClasses.some(sc => sc.name == characterClass.subClass?.value)) {
                Sources.updateCharacterSubClass(character, i, null)
            }
            for (const levelBoon of characterClass.levelBoons) {
                if (levelBoon.feat?.value && !feats.includes(levelBoon.feat.value)) {
                    levelBoon.feat = null;
                }
            }
            if (characterClass.value && !classes.some(c => c.name == characterClass.value)) {
                Sources.removeCharacterClass(character, i);
            }
        }
        if (character.background?.value && !Sources.getBackgrounds(sources).some(b => b.name == character.background.value)) {
            Sources.updateCharacterBackground(character, null);
        }
        const allEquipment = Sources.getEquipment(sources);
        for (let i = 0; i < character.equipment.length; i++) {
            if (!allEquipment.some(e => e.name == character.equipment[i].name)) {
                Sources.removeCharacterEquipment(character, i);
            }
        }
        character.selections = character.selections.filter(s => s.values.every(v => !v.source || sources.includes(v.source)));
        character.sources = sources;
    }

    static updateCharacterRace(character, race) {
        if (character.race?.value != race?.value) {
            character.selections = character.selections.filter(s => s.sourcePropertyName != "race");
            Sources.updateCharacterRaceFeat(character, null);
            character.race = race;
            Sources.updateCharacterSubRace(character, null);
        }
    }

    static updateCharacterRaceFeat(character, feat) {
        if (character.race?.value && character.raceFeat?.value != feat?.value) {
            if (character.raceFeat && character.raceFeat.value != feat?.value) {
                character.selections = character.selections.filter(
                    s => s.sourcePropertyName != `race-${character.race.value}-feat`);
            }
            character.raceFeat = feat;
        }
    }

    static updateCharacterSubRace(character, subRace) {
        if (character.subRace?.value != subRace?.value) {
            character.selections = character.selections.filter(s => s.sourcePropertyName != "subRace");
            character.subRace = subRace;
        }
    }

    static addCharacterClass(character, cls) {
        character.classes.push(cls);
    }

    static removeCharacterClass(character, classIndex) {
        const index = Number(classIndex);
        if (character.classes.length > index) {
            Sources.updateCharacterClass(character, index, null);
            character.classes.splice(index, 1);
        }
    }

    static updateCharacterClass(character, classIndex, cls) {
        const index = Number(classIndex);
        const characterClass = character.classes[index];
        character.selections = character.selections.filter(s => !s.sourcePropertyName.startsWith(`class-${classIndex}`));
        characterClass.value = cls?.value;
        characterClass.text = cls?.text;
        Sources.updateCharacterLevel(character, classIndex, null);
        Sources.updateCharacterSubClass(character, classIndex, null);
    }

    static updateCharacterLevel(character, classIndex, level) {
        const index = Number(classIndex);
        const levelNumber = Number(level);
        const characterClass = character.classes[index];
        const cls = Sources.getClasses(character.sources).find(c => c.name == characterClass.value);
        if (cls && Number(characterClass.level) < Number(cls.subClassLevel)) {
            Sources.updateCharacterSubClass(character, index, null);
        }
        const otherClassesBoons = [];
        for (let i = 0; i < character.classes.length; i++) {
            if (i != index) {
                for (const levelBoon of character.classes[i].levelBoons) {
                    otherClassesBoons.push(levelBoon);
                }
            }
        }
        const levelBoons = characterClass.levelBoons.filter(lb => Number(lb.level) <= levelNumber);
        for (let i = 1; i <= levelNumber; i++) {
            let levelBoon = characterClass.levelBoons.find(lb => Number(lb.level) == i);
            if (!levelBoon) {
                let defaultHitPoints = Math.ceil((Number(cls.hitDieSize) + 1) / 2);
                if (index == 0 && i == 1) {
                    defaultHitPoints = Number(cls.hitDieSize);
                }
                const levelBoonIndex = Sources.#getNextLevelBoonIndex(otherClassesBoons, levelBoons);
                levelBoon = {
                    level: i,
                    hitPoints: defaultHitPoints,
                    index: levelBoonIndex
                };
                levelBoons.push(levelBoon);
            }
        }
        character.classes[index].levelBoons = levelBoons;
        character.classes[index].level = level;
    }

    static updateCharacterSubClass(character, classIndex, subClass) {
        const index = Number(classIndex);
        character.selections = character.selections.filter(s => s.sourcePropertyName != `subClass-${classIndex}`);
        character.classes[index].subClass = subClass;
    }

    static updateCharacterLevelBoon(character, classIndex, levelBoon) {
        const index = Number(classIndex);
        const characterClass = character.classes[index];
        let currentLevelBoon = characterClass.levelBoons.find(lb => lb.level == levelBoon.level);
        if (currentLevelBoon?.feat && currentLevelBoon.feat?.value != levelBoon.feat?.value) {
            character.selections = character.selections.filter(
                s => s.sourcePropertyName != `class-${index}-level-${levelBoon.level}-feat`);
        }
        currentLevelBoon.hitPoints = levelBoon.hitPoints;
        currentLevelBoon.abilityScore1 = levelBoon.abilityScore1;
        currentLevelBoon.abilityScore2 = levelBoon.abilityScore2;
        currentLevelBoon.feat = levelBoon.feat;
    }

    static updateCharacterUseAbilityScorePointsSystem(character) {
        character.useAbilityScorePointsSystem = !character.useAbilityScorePointsSystem;
        const min = character.useAbilityScorePointsSystem ? 8 : 3;
        const max = character.useAbilityScorePointsSystem ? 15 : 18;
        for (const abilityScore of character.abilityScores) {
            if (abilityScore.baseScore < min) {
                abilityScore.baseScore = min;
            }
            if (abilityScore.baseScore > max) {
                abilityScore.baseScore = max;
            }
        }
    }

    static updateCharacterAlignment(character, alignment) {
        if (character.alignment?.value != alignment?.value) {
            character.alignment = alignment;
        }
    }

    static updateCharacterBackground(character, background) {
        if (character.background?.value != background?.value) {
            character.selections = character.selections.filter(s => s.sourcePropertyName != "background");
            character.background = background;
            Sources.updateCharacterTraits(character, []);
            Sources.updateCharacterIdeal(character, null);
            Sources.updateCharacterBond(character, null);
            Sources.updateCharacterFlaw(character, null);
        }
    }

    static updateCharacterTraits(character, traits) {
        let hasChange =
            (character.traits.length != traits.length)
        if (!hasChange) {
            for (let i = 0; i < traits.length; i++) {
                if (character.traits[i].value != traits[i].value) {
                    hasChange = true;
                    break;
                }
            }
        }
        if (hasChange) {
            character.traits = traits;
        }
    }

    static updateCharacterIdeal(character, ideal) {
        if (character.ideal?.value != ideal?.value) {
            character.ideal = ideal;
        }
    }

    static updateCharacterBond(character, bond) {
        if (character.bond?.value != bond?.value) {
            character.bond = bond;
        }
    }

    static updateCharacterFlaw(character, flaw) {
        if (character.flaw?.value != flaw?.value) {
            character.flaw = flaw;
        }
    }

    static addCharacterEquipment(character, item) {
        character.addEquipment(item);
    }

    static removeCharacterEquipment(character, index) {
        const itemName = character.equipment[index].name;
        character.selections = character.selections.filter(s => s.sourcePropertyName != `equipment-${index}`);
        character.removeEquipment(index);
    }

    static updateCharacterSelection(character, selection) {
        character.removeSelection(selection.name);
        character.addSelection(selection);
    }

    static updateCharacterEquipmentSelection(equipment, selection) {
        const index = equipment.selections.findIndex(s => s.name === selection.name);
        if (index > -1) {
            equipment.selections.splice(index, 1);
        }
        if (!equipment.selections.some(s => s.name == selection.name)) {
            equipment.selections.push(selection);
        }
    }

    static applyCharacterModifiers(character) {

        // reset modifiers
        character.modifiers = [];

        // apply saving throw proficiency modifiers
        const targetFilters = {
            targets: ["saving-throw-proficiency"],
            includeTarget: (target) => {
                if (targetFilters.exclude && !targetFilters.targets.includes(target)) {
                    return true;
                }
                if (!targetFilters.exlude && targetFilters.targets.includes(target)) {
                    return true;
                }
                return false;
            }
        }
        Sources.#applyCharacterModifiers(character, targetFilters);

        // apply ability score modifiers
        const abilityScoreTargets = [
            "ability-score:strength",
            "ability-score:intelligence",
            "ability-score:wisdom",
            "ability-score:dexterity",
            "ability-score:constitution",
            "ability-score:charisma",
        ];
        targetFilters.targets = abilityScoreTargets;
        Sources.#applyCharacterModifiers(character, targetFilters);

        // apply skill proficiency modifiers
        targetFilters.targets = ["skill-proficiency"];
        Sources.#applyCharacterModifiers(character, targetFilters);

        // apply all other modifiers
        const excludedTargets = [...abilityScoreTargets];
        excludedTargets.push("saving-throw-proficiency");
        excludedTargets.push("skill-proficiency")
        targetFilters.targets = excludedTargets
        targetFilters.exclude = true;
        Sources.#applyCharacterModifiers(character, targetFilters);
    }

    /*
    Feature:
    - name
    - sourcePropertyName
    - sourcePropertyValue
    - displayType
    - html
    */
    static getCharacterFeatures(character) {

        const features = [];
        const spells = [];

        // race
        if (character.race?.value) {
            const race = Sources.getRaces(character.sources).find(r => r.name == character.race.value);
            Sources.#applyFeaturesAndSpells(race, features, spells, [character]);
            if (character.raceFeat?.value) {
                const raceFeat = Sources.getFeats(character.sources).find(f => f.name == character.raceFeat.value);
                Sources.#applyFeaturesAndSpells(raceFeat, features, spells, [character, `race-${race.name}-feat`]);
            }
        }

        // subRace
        if (character.race?.value && character.subRace?.value) {
            const subRace = Sources
                .getSubRaces(character.sources, character.race.value)
                .find(sr => sr.name == character.subRace.value);
            Sources.#applyFeaturesAndSpells(subRace, features, spells, [character]);
        }

        // classes, subclasses, and feats
        let primaryMulticlassEligibility = true;
        for (let i = 0; i < character.classes.length; i++) {
            const characterClass = character.classes[i];
            if (characterClass.value && characterClass.level) {
                const cls = Sources.getClasses(character.sources).find(c => c.name == characterClass.value);
                let multiclassEligibility = true;
                if (cls.getMulticlassEligibility) {
                    multiclassEligibility
                        = Sources.#invokeFunction(cls.getMulticlassEligibility, { isEligible: false }, [character]);
                }
                if (i == 0) {
                    primaryMulticlassEligibility = multiclassEligibility;
                }
                else {
                    if (!primaryMulticlassEligibility || !multiclassEligibility) {
                        continue;
                    }
                }
                Sources.#applyFeaturesAndSpells(cls, features, spells, [character, i]);
            }
            if (characterClass.value && characterClass.level && characterClass.subClass?.value) {
                const subClass = Sources.getSubClasses(character.sources, characterClass.value)
                    .find(sc => sc.name == characterClass.subClass.value);
                Sources.#applyFeaturesAndSpells(subClass, features, spells, [character, i]);
            }
            for (const levelBoon of characterClass.levelBoons) {
                if (levelBoon.feat?.value) {
                    const feat = Sources.getFeats(character.sources).find(f => f.name == levelBoon.feat?.value);
                    Sources.#applyFeaturesAndSpells(feat, features, spells, [character, `class-${i}-level-${levelBoon.level}-feat`]);
                }
            }
        }

        // background
        if (character.background?.value) {
            const background = Sources.getBackgrounds(character.sources).find(b => b.name == character.background.value);
            Sources.#applyFeaturesAndSpells(background, features, spells, [character]);
        }

        // equipment
        for (let i = 0; i < character.equipment.length; i++) {
            const equipment = Sources.getEquipment(character.sources).find(e => e.name == character.equipment[i].name);
            Sources.#applyFeaturesAndSpells(equipment, features, spells, [character, i]);
        }

        // spells
        const uniqueSpells = [];
        for (const spell of spells) {
            if (!uniqueSpells.some(us => us == spell)) {
                uniqueSpells.push(spell);
            }
        }
        const spellCastingModifiers = character.modifiers
            .filter(m =>
                (m.target == "spell-casting-class")
                && (m.sourcePropertyName.startsWith("class-") || m.sourcePropertyName.startsWith("subClass-")))
            .map(m => m.value);
        const abilities = Sources.getAbilities();
        let spellClasses = [];
        for (const modifier of spellCastingModifiers) {
            const parts = modifier.split(":");
            const spellClassName = parts[0];
            const spellClassTitle = spellClassName.charAt(0).toUpperCase() + spellClassName.slice(1);
            const spellClassAttackAbility = parts[1];
            spellClasses.push({
                name: spellClassName,
                title: spellClassTitle,
                attackAbility: spellClassAttackAbility
            });
        }
        for (const spellName of uniqueSpells) {
            const spell = Sources.getSpells(character.sources).find(s => s.name == spellName);
            if (spell?.applyFeatures) {
                spell.applyFeatures(features, character, spellClasses);
            }
        }

        // basic attacks
        const basicUnarmedStrike = {
            name: "basic-unarmed-strike",
            title: "Unarmed strike",
            properties: [
                { name: "weapon-name", value: "basic-unarmed-strike" },
                { name: "damage-dice", value: "1d1" },
                { name: "damage-type", value: "bludgeoning" }
            ]
        };
        features.push(character.getWeaponAttackCard(-1, basicUnarmedStrike));
        const basicImprovisedWeapon = {
            name: "basic-improvised-weapon",
            title: "Improvised weapon",
            properties: [
                { name: "weapon-name", value: "basic-improvised-weapon" },
                { name: "damage-dice", value: "1d4" },
                { name: "damage-type", value: "bludgeoning" },
                { name: "range", value: "20/60" }
            ]
        };
        features.push(character.getWeaponAttackCard(-1, basicImprovisedWeapon));
        features.push({
            name: "basic-grapple-shove",
            title: "Grapple/shove",
            cardType: "attack-card",
            attacks: [
                {
                    description: "Athletics vs. Athletics or Acrobatics",
                    modifiers: [],
                    notes: ["Target is grappled, knocked prone, or moved 5 ft."]
                }
            ]
        });

        return features;

    }

    static #applyFeaturesAndSpells(domainSource, features, spells, parameters) { 
        try {
            if (domainSource?.applyFeatures) {
                domainSource.applyFeatures(features, ...parameters);
            }
            if (domainSource?.applySpells) {
                domainSource.applySpells(spells, ...parameters);
            }
        }
        catch (error) {
            console.error(error);
        }
    }

    static #loadSources(sourceMethodName, sourceName) {
        const allSourceItems = [];
        for (const source of Sources.getSources()) {
            if (source[sourceMethodName]) {
                const sourceItems = source[sourceMethodName]();
                for (const sourceItem of sourceItems) {
                    const nameCollision = allSourceItems.find(si => si.name == sourceItem.name);
                    if (nameCollision) {
                        console.warn(`Duplicate ${sourceName}: ${sourceItem.name}. Sources: ${nameCollision.source.name}, ${source.name}`);
                    }
                    else {
                        sourceItem.source = source;
                        allSourceItems.push(sourceItem);
                    }
                }
            }
        }
        return allSourceItems;
    }

    static async #getHtml(basePath, path) {
        if (!path) {
            return "";
        }
        let fullPath = (path.startsWith("/")) ? basePath + path : basePath + "/" + path;
        const response = await UIKit.resourceManager.fetch(fullPath);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        return await response.text();
    }

    static #getNextLevelBoonIndex(otherClassesBoons, levelBoons) {
        let lastIndex = -1;
        for (const levelBoon of otherClassesBoons) {
            const index = Number(levelBoon.index);
            if (index > lastIndex) {
                lastIndex = index;
            }
        }
        for (const levelBoon of levelBoons) {
            const index = Number(levelBoon.index);
            if (index > lastIndex) {
                lastIndex = index;
            }
        }
        return lastIndex + 1;
    }

    static #applyCharacterModifiers(character, targetFilters) {
        
        // race and sub race
        if (character.race?.value) {
            const race = Sources.getRaces(character.sources).find(r => r.name == character.race?.value);
            if (race?.applyModifiers) {
                Sources.#invokeAction(race.applyModifiers, [character, targetFilters]);
            }
            if (character.raceFeat?.value) {
                const raceFeat = Sources.getFeats(character.sources).find(f => f.name == character.raceFeat.value);
                if (raceFeat.applyModifiers) {
                    Sources.#invokeAction(raceFeat.applyModifiers, [character, `race-${race.name}-feat`, targetFilters]);
                }
            }
            if (character.subRace?.value) {
                const subRace = Sources
                    .getSubRaces(character.sources, character.race.value)
                    .find(sr => sr.name == character.subRace.value);
                if (subRace.applyModifiers) {
                    Sources.#invokeAction(subRace.applyModifiers, [character, targetFilters]);
                }
            }     
        }

        // background
        if (character.background?.value) {
            const background = Sources.getBackgrounds(character.sources).find(b => b.name == character.background.value);
            if (background.applyModifiers) {
                Sources.#invokeAction(background.applyModifiers, [character, targetFilters]);
            }
        }

        // classes
        let primaryMulticlassEligibility = true;
        for (let i = 0; i < character.classes.length; i++) {
            const characterClass = character.classes[i];
            if (characterClass.value && characterClass.level) {
                const cls = Sources.getClasses(character.sources).find(c => c.name == characterClass.value);
                let multiclassEligibility = true;
                if (cls.getMulticlassEligibility) {
                    multiclassEligibility
                        = Sources.#invokeFunction(cls.getMulticlassEligibility, { isEligible: false }, [character]);
                }
                if (i == 0) {
                    primaryMulticlassEligibility = multiclassEligibility;
                }
                else {
                    if (!primaryMulticlassEligibility || !multiclassEligibility) {
                        continue;
                    }
                }
                for (const levelBoon of characterClass.levelBoons) {
                    if (levelBoon.abilityScore1) {
                        const includeAbility1Target = targetFilters.includeTarget(`ability-score:${levelBoon.abilityScore1}`);
                        if (includeAbility1Target) {
                            character.addModifier({
                                name: `${characterClass.value}-${levelBoon.level}-ability-score-modifier-1`,
                                target: `ability-score:${levelBoon.abilityScore1}`,
                                value: 1,
                                sourcePropertyName: `class-${i}-level-${levelBoon.level}-ability-score-1`,
                                sourcePropertyValue: levelBoon.abilityScore1,
                                title: `${cls.title} Level ${levelBoon.level} ability score improvement`
                            });
                        }
                    }
                    if (levelBoon.abilityScore2) {
                        const includeAbility2Target = targetFilters.includeTarget(`ability-score:${levelBoon.abilityScore2}`);
                        if (includeAbility2Target) {
                            character.addModifier({
                                name: `${characterClass.value}-${levelBoon.level}-ability-score-modifier-2`,
                                target: `ability-score:${levelBoon.abilityScore2}`,
                                value: 1,
                                sourcePropertyName: `class-${i}-level-${levelBoon.level}-ability-score-2`,
                                sourcePropertyValue: levelBoon.abilityScore2,
                                title: `${cls.title} Level ${levelBoon.level} ability score improvement`,
                            });
                        } 
                    }
                    if (levelBoon.feat?.value) {
                        const feat = Sources.getFeats(character.sources).find(f => f.name == levelBoon.feat.value);
                        if (feat.applyModifiers) {
                            Sources.#invokeAction(feat.applyModifiers, [character, `class-${i}-level-${levelBoon.level}-feat`, targetFilters]);
                        }
                    }
                }
                if (cls.applyModifiers) {
                    cls.applyModifiers(character, i, targetFilters);
                }
                if (characterClass.subClass?.value) {
                    const subClass = Sources
                        .getSubClasses(character.sources, characterClass.value)
                        .find(sc => sc.name == characterClass.subClass.value);
                    if (subClass.applyModifiers) {
                        Sources.#invokeAction(subClass.applyModifiers, [character, i, targetFilters]);
                    }
                }               
            }
        }

        // equipment
        const allEquipment = Sources.getEquipment(character.sources);
        for (let i = 0; i < character.equipment.length; i++) {
            const characterItem = character.equipment[i];
            if (characterItem.isEquipped) {
                const item = allEquipment.find(e => e.name == character.equipment[i].name);
                if (item.applyModifiers) {
                    Sources.#invokeAction(item.applyModifiers, [character, i, targetFilters]);
                }
            }
        }
    }

    static #invokeAction(action, args) {
        try {
            action(...args);
        }
        catch (error) {
            console.error(error);
        }
    }

    static #invokeFunction(func, errorResponse, args) {
        try {
            return func(...args);
        }
        catch (error) {
            console.error(error);
            return errorResponse;
        }
    }

}
