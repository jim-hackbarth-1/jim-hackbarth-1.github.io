
export class PaladinOathOfEnlightenment {

    static get name() {
        return "paladin-oath-of-enlightenment";
    }

    static get title() {
        return "Oath of Enlightenment";
    }

    static get htmlPath() {
        return "lands-of-aedun/sub-classes/paladin-oath-of-enlightenment.html";
    }

    static get className() {
        return "paladin";
    }

    static getSelections(character, classIndex) {
        const selections = [];
        const level = Number(character.classes.find(c => c.value == "paladin").level);
        if (level >= 7) {
            selections.push(character.getSelection(
                character.selections, `${PaladinOathOfEnlightenment.name}-cantrips`, "Cantrips", 2, [{ name: "spells" }]));
        }
        return selections;
    }

    static getSelectionOptions(character, classIndex, selectionName, sources) {
        let options = [];
        if (selectionName == `${PaladinOathOfEnlightenment.name}-cantrips`) {
            let spells = [...sources.find(s => s.name == "spells").options];
            spells = spells.filter(s => s.classes.includes("wizard") && Number(s.level) == 0);
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(spells, selectedValues, [], "Cantrips (choose 2) ...", true);
        }
        return options;
    }

    static applyModifiers(character, classIndex, targetFilters) {
        const modifiers = [];
        const level = Number(character.classes.find(c => c.value == "paladin").level);
        if (level < 7) {
            character.removeSelection(`${PaladinOathOfEnlightenment.name}-cantrips`);
        }

        if (level >= 15) {
            modifiers.push({
                name: `${PaladinOathOfEnlightenment.name}-lord-arcanist-spell-attack-modifier`,
                target: "to-hit",
                value: 2,
                title: "Lord Arcanist",
                conditions: [{ name: "is-spell" }]
            });
        }
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `subClass-${classIndex}`;
                modifier.sourcePropertyValue = PaladinOathOfEnlightenment.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, classIndex) {
        const tempFeatures = [];
        const level = Number(character.classes.find(c => c.value == "paladin").level);

        if (level >= 3) {

            // Arcane captain
            const arcaneCaptionHtml = `
                <p>
                    As an action, you present your holy symbol and speak a prayer of inspiration.  You and all allied spell-casters within 60 feet, that can hear you, gain the following features for the next minute.
                    <ul>
                        <li>You have advantage on Constitution saving throws that you make to maintain your concentration on a spell when you take damage.</li>
                        <li>When a hostile creature's movement provokes an opportunity attack from you, you can use your reaction to cast a spell at the creature, rather than making an opportunity attack. The spell must have a casting time of 1 action and must target only that creature.</li>
                    </ul>
                </p>
                <p>
                    Additionally, after speaking your prayer of inspiration, you may cast a spell as a bonus action.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${PaladinOathOfEnlightenment.name}-arcane-captain`, "Channel Divinity: Arcane captain", arcaneCaptionHtml));

            // Aura of clarity
            const auraOfClarityHtml = `
                <p>
                    As a bonus action, you raise your holy symbol and speak a mystic word of protection.  For the next minute, allies within 30 feet, that can see you, have advantage on effects that frighten or charm and have resistance to psychic damage.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${PaladinOathOfEnlightenment.name}-aura-of-clarity`, "Channel Divinity: Aura of clarity", auraOfClarityHtml));
        }

        if (level >= 7) {

            // Knight exemplar
            const knightExamplarHtml = `
                <p>
                    Your pursuit of knowledge has granted you both practical skills and access to arcane powers. You have learned two wizard cantrips and have gained the following abilities:
                    <ul>
                        <li>You have advantage on Wisdom (Perception) and Intelligence (Investigation) checks made to detect the presence of secret doors.</li>
                        <li>You have advantage on saving throws made to avoid or resist traps.</li>
                        <li>You have resistance to the damage dealt by traps.</li>
                        <li>Travelling at a fast pace doesn't impose the normal -5 penalty on your passive Wisdom (Perception) score.</li>
                    </ul>
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${PaladinOathOfEnlightenment.name}-knight-exemplar`, "Knight exemplar", knightExamplarHtml));
        }

        // Lord arcanist
        if (level >= 15) {
            const lordArcanistHtml = `
                <p>
                    You cast your spells with uncanny accuracy and to deadly effect.  You gain a +2 bonus on attack rolls made for spell attacks and when you roll a 1 or a 2 on a damage die you may reroll the die and must use the new roll.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${PaladinOathOfEnlightenment.name}-lord-arcanist`, "Lord arcanist", lordArcanistHtml));
        }

        // Epiphany of the arch-inquisitor
        if (level >= 20) {
            const epiphanyHtml = `
                <p>
                    Your knowledge and wisdom are legendary.  As a reaction to a spell attack by you or an ally who can hear you, you speak a mystic word of insight. If the spell requires an attack roll, the caster has advantage on the roll.  If the spell requires a saving throw, the targets have disadvantage on the save.  Damage from the attack roll is always the maximum possible result of the damage dice rolled.  Once you use this feature, it can’t be used again until after a long rest.
                </p>
            `;
            const epiphany = character.getFeatureCard(
                `${PaladinOathOfEnlightenment.name}-epiphany`, "Epiphany of the arch-inquisitor", epiphanyHtml);
            epiphany.useInfo = { reset: "long-rest", uses: 1 };
            tempFeatures.push(epiphany);
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `subClass-${classIndex}`;
            feature.sourcePropertyValue = PaladinOathOfEnlightenment.name;
            feature.cardSource = PaladinOathOfEnlightenment.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {
        const characterClass = character.classes.find(c => c.value == "paladin");
        const tempSpells = [];

        const cantrips = character.selections.find(s => s.name == `${PaladinOathOfEnlightenment.name}-cantrips`)?.values ?? [];
        for (const cantrip of cantrips) {
            if (cantrip.value) {
                tempSpells.push(cantrip.value);
            }
        }

        if (characterClass.level >= 3) {
            tempSpells.push("identify");
            tempSpells.push("comprehend-languages");
        }
        if (characterClass.level >= 5) {
            tempSpells.push("locate-object");
            tempSpells.push("see-invisibility");
        }
        if (characterClass.level >= 9) {
            tempSpells.push("leomunds-tiny-hut");
            tempSpells.push("tongues");
        }
        if (characterClass.level >= 13) {
            tempSpells.push("freedom-of-movement");
            tempSpells.push("locate-creature");
        }
        if (characterClass.level >= 17) {
            tempSpells.push("legend-lore");
            tempSpells.push("scrying");
        }

        for (const spell of tempSpells) {
            spells.push(spell);
        }
    }

    static getSpellCastingInfo(character, allSpells, classSpellCastingInfo) {
        if (!classSpellCastingInfo) {
            return classSpellCastingInfo;
        }
        const characterClass = character.classes.find(c => c.value == "paladin");
        if (characterClass.level >= 3) {
            PaladinOathOfEnlightenment.#addSpell("identify", allSpells, classSpellCastingInfo);
            PaladinOathOfEnlightenment.#addSpell("comprehend-languages", allSpells, classSpellCastingInfo);
        }
        if (characterClass.level >= 5) {
            PaladinOathOfEnlightenment.#addSpell("locate-object", allSpells, classSpellCastingInfo);
            PaladinOathOfEnlightenment.#addSpell("see-invisibility", allSpells, classSpellCastingInfo);
        }
        if (characterClass.level >= 9) {
            PaladinOathOfEnlightenment.#addSpell("leomunds-tiny-hut", allSpells, classSpellCastingInfo);
            PaladinOathOfEnlightenment.#addSpell("tongues", allSpells, classSpellCastingInfo);
        }
        if (characterClass.level >= 13) {
            PaladinOathOfEnlightenment.#addSpell("freedom-of-movement", allSpells, classSpellCastingInfo);
            PaladinOathOfEnlightenment.#addSpell("locate-creature", allSpells, classSpellCastingInfo);
        }
        if (characterClass.level >= 17) {
            PaladinOathOfEnlightenment.#addSpell("legend-lore", allSpells, classSpellCastingInfo);
            PaladinOathOfEnlightenment.#addSpell("scrying", allSpells, classSpellCastingInfo);
        }
        return classSpellCastingInfo;
    }

    static #addSpell(spellName, allSpells, classSpellCastingInfo) {
        const spell = allSpells.find(s => s.name == spellName);
        const spellLevel = classSpellCastingInfo.spellLevels.find(sl => sl.level == spell.level);
        if (spellLevel) {
            if (!spellLevel.spells) {
                spellLevel.spells = [];
            }
            let foundSpell = spellLevel.spells.find(s => s.title == spell.title);
            if (foundSpell) {
                foundSpell.alwaysPrepared = true;
            }
            else {
                spellLevel.spells.push({ title: spell.title, alwaysPrepared: true });
            }
        }
    }

}
