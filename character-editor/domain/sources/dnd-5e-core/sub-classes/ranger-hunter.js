
export class RangerHunter {

    static get name() {
        return "ranger-hunter";
    }

    static get title() {
        return "Hunter";
    }

    static get htmlPath() {
        return "dnd-5e-core/sub-classes/ranger-hunter.html";
    }

    static get className() {
        return "ranger";
    }

    static getSelections(character, classIndex) {
        let selections = [];
        const level = Number(character.classes.find(c => c.value == "ranger").level);
        if (level >= 3) {
            selections.push(character.getSelection(
                character.selections, `${RangerHunter.name}-hunters-prey`, "Hunter's Prey", 1));
        }
        if (level >= 7) {
            selections.push(character.getSelection(
                character.selections, `${RangerHunter.name}-defensive-tactics`, "Defensive Tactics", 1));
        }
        if (level >= 11) {
            selections.push(character.getSelection(
                character.selections, `${RangerHunter.name}-multiattack`, "Multiattack", 1));
        }
        if (level >= 15) {
            selections.push(character.getSelection(
                character.selections, `${RangerHunter.name}-superior-hunters-defense`, "Superior Hunter’s Defense", 1));
        }
        return selections;
    }

    static getSelectionOptions(character, classIndex, selectionName, sources) {
        if (selectionName == `${RangerHunter.name}-hunters-prey`) {
            const huntersPrey = [...RangerHunter.#huntersPrey];
            for (const prey of huntersPrey) {
                prey.html = RangerHunter.#getOptionHtml(prey.title, prey.content);
            }
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            return character.getSelectionOptions(
                huntersPrey, selectedValues, [], "Hunter's Prey (choose 1) ...", true);
        }
        if (selectionName == `${RangerHunter.name}-defensive-tactics`) {
            const tactics = [...RangerHunter.#defensiveTactics];
            for (const tactic of tactics) {
                tactic.html = RangerHunter.#getOptionHtml(tactic.title, tactic.content);
            }
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            return character.getSelectionOptions(
                tactics, selectedValues, [], "Defensive Tactics (choose 1) ...", true);
        }
        if (selectionName == `${RangerHunter.name}-multiattack`) {
            const multiAttackOptions = [...RangerHunter.#multiattackOptions];
            for (const option of multiAttackOptions) {
                option.html = RangerHunter.#getOptionHtml(option.title, option.content);
            }
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            return character.getSelectionOptions(
                multiAttackOptions, selectedValues, [], "Multiattack (choose 1) ...", true);
        }
        if (selectionName == `${RangerHunter.name}-superior-hunters-defense`) {
            const superiorHuntersDefenseOptions = [...RangerHunter.#superiorHuntersDefenseOptions];
            for (const option of superiorHuntersDefenseOptions) {
                option.html = RangerHunter.#getOptionHtml(option.title, option.content);
            }
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            return character.getSelectionOptions(
                superiorHuntersDefenseOptions, selectedValues, [], "Superior Hunter’s Defense (choose 1) ...", true);
        }
        return [];
    }

    static applyModifiers(character, classIndex, targetFilters) {

    }

    static applyFeatures(features, character, classIndex) {
        const tempFeatures = [];
        const level = Number(character.classes.find(c => c.value == "ranger").level);
        if (level >= 3) {
            const huntersPrey = RangerHunter.#getSelection(character, `${RangerHunter.name}-hunters-prey`);
            if (huntersPrey) {
                const huntersPreyTitle = `Hunter's Prey - ${huntersPrey.text}`
                const huntersPreyHtml = `<p>${RangerHunter.#huntersPrey.find(hp => hp.name == huntersPrey.value).content}</p>`;
                tempFeatures.push(
                    character.getFeatureCard(`${RangerHunter.name}-hunters-prey`, huntersPreyTitle, huntersPreyHtml));
            }
        }
        if (level >= 7) {
            const defensiveTactic = RangerHunter.#getSelection(character, `${RangerHunter.name}-defensive-tactics`);
            if (defensiveTactic) {
                const defensiveTacticTitle = `Defensive Tactics - ${defensiveTactic.text}`
                const defensiveTacticHtml = `<p>${RangerHunter.#defensiveTactics.find(dt => dt.name == defensiveTactic.value).content}</p>`;
                tempFeatures.push(
                    character.getFeatureCard(`${RangerHunter.name}-defensive-tactics`, defensiveTacticTitle, defensiveTacticHtml));
            }
        }
        if (level >= 11) {
            const multiattack = RangerHunter.#getSelection(character, `${RangerHunter.name}-multiattack`);
            if (multiattack) {
                const multiattackTitle = `Multiattack - ${multiattack.text}`
                const multiattackHtml = `<p>${RangerHunter.#multiattackOptions.find(mo => mo.name == multiattack.value).content}</p>`;
                tempFeatures.push(
                    character.getFeatureCard(`${RangerHunter.name}-multiattack`, multiattackTitle, multiattackHtml));
            }
        }
        if (level >= 15) {
            const defense = RangerHunter.#getSelection(character, `${RangerHunter.name}-superior-hunters-defense`);
            if (defense) {
                const defenseTitle = `Superior Hunter’s Defense - ${defense.text}`
                const defenseHtml = `<p>${RangerHunter.#superiorHuntersDefenseOptions.find(shdo => shdo.name == defense.value).content}</p>`;
                tempFeatures.push(
                    character.getFeatureCard(`${RangerHunter.name}-superior-hunters-defense`, defenseTitle, defenseHtml));
            }
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `subClass-${classIndex}`;
            feature.sourcePropertyValue = RangerHunter.name;
            feature.cardSource = RangerHunter.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {

    }

    static getSpellCastingInfo(character, allSpells, classSpellCastingInfo) {
        return classSpellCastingInfo;
    }

    static #huntersPrey = [
        { name: "colossus-slayer", title: "Colossus Slayer", content: "Your tenacity can wear down the most potent foes. When you hit a creature with a weapon attack, the creature takes an extra 1d8 damage if it’s below its hit point maximum. You can deal this extra damage only once per turn." },
        { name: "giant-killer", title: "Giant Killer", content: "When a Large or larger creature within 5 feet of you hits or misses you with an attack, you can use your reaction to attack that creature immediately after its attack, provided that you can see the creature." },
        { name: "horde-breaker", title: "Horde Breaker", content: "Once on each of your turns when you make a weapon attack, you can make another attack with the same weapon against a different creature that is within 5 feet of the original target and within range of your weapon." }
    ];

    static #defensiveTactics = [
        { name: "escape-the-horde", title: "Escape the Horde", content: "Opportunity attacks against you are made with disadvantage." },
        { name: "multiattack-defense", title: "Multiattack Defense", content: "When a creature hits you with an attack, you gain a +4 bonus to AC against all subsequent attacks made by that creature for the rest of the turn." },
        { name: "steel-will", title: "Steel Will", content: "You have advantage on saving throws against being frightened." }
    ];

    static #multiattackOptions = [
        { name: "volley", title: "Volley", content: "You can use your action to make a ranged attack against any number of creatures within 10 feet of a point you can see within your weapon’s range. You must have ammunition for each target, as normal, and you make a separate attack roll for each target." },
        { name: "whirlwind-attack", title: "Whirlwind Attack", content: "You can use your action to make a melee attack against any number of creatures within 5 feet of you, with a separate attack roll for each target." }
    ];

    static #superiorHuntersDefenseOptions = [
        { name: "evasion", title: "Evasion", content: "When you are subjected to an effect, such as a red dragon’s fiery breath or a lightning bolt spell, that allows you to make a Dexterity saving throw to take only half damage, you instead take no damage if you succeed on the saving throw, and only half damage if you fail." },
        { name: "stand-against-the-tide", title: "Stand Against the Tide", content: "When a hostile creature misses you with a melee attack, you can use your reaction to force that creature to repeat the same attack against another creature (other than itself) of your choice." },
        { name: "uncanny-dodge", title: "Uncanny Dodge", content: "When an attacker that you can see hits you with an attack, you can use your reaction to halve the attack’s damage against you." }
    ];

    static #getOptionHtml(title, content) {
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

    static #getSelection(character, selectionName) {
        let selection = null;
        const selections = character.selections.find(o => o.name == selectionName)?.values ?? [];
        if (selections.length > 0) {
            selection = selections[0];
        }
        return selection;
    }
}
