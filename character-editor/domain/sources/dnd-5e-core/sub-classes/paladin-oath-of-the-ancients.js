
export class PaladinOathOfTheAncients{

    static get name() {
        return "paladin-oath-of-the-ancients";
    }

    static get title() {
        return "Oath of the Ancients";
    }

    static get htmlPath() {
        return "dnd-5e-core/sub-classes/paladin-oath-of-the-ancients.html";
    }

    static get className() {
        return "paladin";
    }

    static getSelections(character, classIndex) {
        return [];
    }

    static getSelectionOptions(character, classIndex, selectionName, sources) {
        return [];
    }

    static applyModifiers(character, classIndex, targetFilters) {

    }

    static applyFeatures(features, character, classIndex) {
        const tempFeatures = [];
        const level = Number(character.classes.find(c => c.value == "paladin").level);

        if (level >= 3) {
            // Nature's Wrath
            const naturesWrathHtml = `
                <p>
                    You can use your Channel Divinity to invoke primeval forces to ensnare a foe. As an action, you can cause spectral vines to spring up and reach for a creature within 10 feet of you that you can see. The creature must succeed on a Strength or Dexterity saving throw (its choice) or be restrained. While restrained by the vines, the creature repeats the saving throw at the end of each of its turns. On a success, it frees itself and the vines vanish.
                </p>
            `;
            const naturesWrathAttack = character.getAttackInfo({ target: "dc", attackAbility: "charisma", saveAbility: "strength or dexterity" });
            tempFeatures.push(character.getFeatureCard(
                `${PaladinOathOfTheAncients.name}-natures-wrath`, "Channel Divinity: Nature's Wrath", naturesWrathHtml, PaladinOathOfTheAncients.title, naturesWrathAttack));

            // Turn the Faithless
            const turnTheFaithlessHtml = `
                <p>
                    You can use your Channel Divinity to utter ancient words that are painful for fey and fiends to hear. As an action, you present your holy symbol, and each fey or fiend within 30 feet of you that can hear you must make a Wisdom saving throw. On a failed save, the creature is turned for 1 minute or until it takes damage.
                </p>
                <p>
                    A turned creature must spend its turns trying to move as far away from you as it can, and it can't willingly move to a space within 30 feet of you. It also can't take reactions. For its action, it can use only the Dash action or try to escape from an effect that prevents it from moving. If there's nowhere to move, the creature can use the Dodge action.
                </p>
                <p>
                    If the creature's true form is concealed by an illusion, shapeshifting, or other effect, that form is revealed while it is turned.
                </p>
            `;
            const turnTheFaithlessAttack = character.getAttackInfo({ target: "dc", attackAbility: "charisma", saveAbility: "wisdom" });
            tempFeatures.push(character.getFeatureCard(
                `${PaladinOathOfTheAncients.name}-turn-the-faithless`, "Channel Divinity: Turn the Faithless", turnTheFaithlessHtml, PaladinOathOfTheAncients.title, turnTheFaithlessAttack));
        }
        
        // Aura of Warding
        if (level >= 7) {
            let auraRange = 10;
            if (level >= 18) {
                auraRange = 30;
            }
            const auraOfWardingHtml = `
                <p>
                    Ancient magic lies so heavily upon you that it forms an eldritch ward. You and friendly creatures within ${auraRange} feet of you have resistance to damage from spells.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${PaladinOathOfTheAncients.name}-aura-of-warding`, "Aura of Warding", auraOfWardingHtml));
        }

        // Undying Sentinel
        if (level >= 15) {
            const undyingSentinelHtml = `
                <p>
                    When you are reduced to 0 hit points and are not killed outright, you can choose to drop to 1 hit point instead. Once you use this ability, you can't use it again until you finish a long rest.
                </p>
                <p>
                    Additionally, you suffer none of the drawbacks of old age, and you can't be aged magically.
                </p>
            `;
            const undyingSentinel = character.getFeatureCard(
                `${PaladinOathOfTheAncients.name}-undying-sentinel`, "Undying Sentinel", undyingSentinelHtml);
            undyingSentinel.useInfo = { reset: "long-rest", uses: 1 };
            tempFeatures.push(undyingSentinel);
        }

        // Elder Champion
        if (level >= 20) {
            const elderChampionHtml = `
                <p>
                    You can assume the form of an ancient force of nature, taking on an appearance you choose. For example, your skin might turn green or take on a bark-like texture, your hair might become leafy or moss-like, or you might sprout antlers or a lion-like mane.
                </p>
                <p>
                    Using your action, you undergo a transformation. For 1 minute, you gain the following benefits:
                    <ul>
                        <li>At the start of each of your turns, you regain 10 hit points.</li>
                        <li>Whenever you cast a paladin spell that has a casting time of 1 action, you can cast it using a bonus action instead.</li>
                        <li>Enemy creatures within 10 feet of you have disadvantage on saving throws against your paladin spells and Channel Divinity options.</li>
                    </ul>
                </p>
                <p>
                    Once you use this feature, you can't use it again until you finish a long rest.
                </p>
            `;
            const elderChampion = character.getFeatureCard(
                `${PaladinOathOfTheAncients.name}-elder-champion`, "Elder Champion", elderChampionHtml);
            elderChampion.useInfo = { reset: "long-rest", uses: 1 };
            tempFeatures.push(elderChampion);
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `subClass-${classIndex}`;
            feature.sourcePropertyValue = PaladinOathOfTheAncients.name;
            feature.cardSource = PaladinOathOfTheAncients.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {
        const characterClass = character.classes.find(c => c.value == "paladin");
        const tempSpells = [];

        if (characterClass.level >= 3) {
            tempSpells.push("ensnaring-strike");
            tempSpells.push("speak-with-animals");
        }
        if (characterClass.level >= 5) {
            tempSpells.push("moonbeam");
            tempSpells.push("misty-step");
        }
        if (characterClass.level >= 9) {
            tempSpells.push("plant-growth");
            tempSpells.push("protection-from-energy");
        }
        if (characterClass.level >= 13) {
            tempSpells.push("ice-storm");
            tempSpells.push("stoneskin");
        }
        if (characterClass.level >= 17) {
            tempSpells.push("commune-with-nature");
            tempSpells.push("tree-stride");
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
            PaladinOathOfTheAncients.#addSpell("ensnaring-strike", allSpells, classSpellCastingInfo);
            PaladinOathOfTheAncients.#addSpell("speak-with-animals", allSpells, classSpellCastingInfo);
        }
        if (characterClass.level >= 5) {
            PaladinOathOfTheAncients.#addSpell("moonbeam", allSpells, classSpellCastingInfo);
            PaladinOathOfTheAncients.#addSpell("misty-step", allSpells, classSpellCastingInfo);
        }
        if (characterClass.level >= 9) {
            PaladinOathOfTheAncients.#addSpell("plant-growth", allSpells, classSpellCastingInfo);
            PaladinOathOfTheAncients.#addSpell("protection-from-energy", allSpells, classSpellCastingInfo);
        }
        if (characterClass.level >= 13) {
            PaladinOathOfTheAncients.#addSpell("ice-storm", allSpells, classSpellCastingInfo);
            PaladinOathOfTheAncients.#addSpell("stoneskin", allSpells, classSpellCastingInfo);
        }
        if (characterClass.level >= 17) {
            PaladinOathOfTheAncients.#addSpell("commune-with-nature", allSpells, classSpellCastingInfo);
            PaladinOathOfTheAncients.#addSpell("tree-stride", allSpells, classSpellCastingInfo);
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
