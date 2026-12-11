
export class PaladinOathOfDevotion {

    static get name() {
        return "paladin-oath-of-devotion";
    }

    static get title() {
        return "Oath of Devotion";
    }

    static get htmlPath() {
        return "dnd-5e-core/sub-classes/paladin-oath-of-devotion.html";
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
            // Sacred Weapon
            const sacredWeaponHtml = `
                <p>
                    As an action, you can imbue one weapon that you are holding with positive energy, using your Channel Divinity. For 1 minute, you add your Charisma modifier to attack rolls made with that weapon (with a minimum bonus of +1). The weapon also emits bright light in a 20-foot radius and dim light 20 feet beyond that. If the weapon is not already magical, it becomes magical for the duration.
                </p>
                <p>
                    You can end this effect on your turn as part of any other action. If you are no longer holding or carrying this weapon, or if you fall unconscious, this effect ends.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${PaladinOathOfDevotion.name}-sacred-weapon`, "Channel Divinity: Sacred Weapon", sacredWeaponHtml));

            // Turn the Unholy
            const turnTheUnholyHtml = `
                <p>
                    As an action, you present your holy symbol and speak a prayer censuring fiends and undead, using your Channel Divinity. Each fiend or undead that can see or hear you within 30 feet of you must make a Wisdom saving throw. If the creature fails its saving throw, it is turned for 1 minute or until it takes damage.
                </p>
                <p>
                    A turned creature must spend its turns trying to move as far away from you as it can, and it can’t willingly move to a space within 30 feet of you. It also can’t take reactions. For its action, it can use only the Dash action or try to escape from an effect that prevents it from moving. If there’s nowhere to move, the creature can use the Dodge action.
                </p>
            `;
            const turnTheUnholyAttack = character.getAttackInfo({ target: "dc", attackAbility: "charisma", saveAbility: "wisdom" });
            tempFeatures.push(character.getFeatureCard(
                `${PaladinOathOfDevotion.name}-turn-the-unholy`, "Channel Divinity: Turn the Unholy", turnTheUnholyHtml, PaladinOathOfDevotion.title, turnTheUnholyAttack));
        }

        // Aura of Devotion
        if (level >= 7) {
            let auraRange = 10;
            if (level >= 18) {
                auraRange = 30;
            }
            const auraOfDevotionHtml = `
                <p>
                    You and friendly creatures within ${auraRange} feet of you can’t be charmed while you are conscious.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${PaladinOathOfDevotion.name}-aura-of-devotion`, "Aura of Devotion", auraOfDevotionHtml));
        }

        // Purity of Spirit
        if (level >= 15) {
            const purityOfSpiritHtml = `
                <p>
                    You are always under the effects of a protection from evil and good spell.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${PaladinOathOfDevotion.name}-purity-of-spirit`, "Purity of Spirit", purityOfSpiritHtml));
        }

        // Holy Nimbus
        if (level >= 20) {
            const holyNimbusHtml = `
                <p>
                    As an action, you can emanate an aura of sunlight. For 1 minute, bright light shines from you in a 30-foot radius, and dim light shines 30 feet beyond that.
                </p>
                <p>
                    Whenever an enemy creature starts its turn in the bright light, the creature takes 10 radiant damage.
                </p>
                <p>
                    In addition, for the duration, you have advantage on saving throws against spells cast by fiends or undead.
                </p>
                <p>
                    Once you use this feature, you can’t use it again until you finish a long rest.
                </p>
            `;
            const holyNimbus = character.getFeatureCard(
                `${PaladinOathOfDevotion.name}-holy-nimbus`, "Holy Nimbus", holyNimbusHtml);
            holyNimbus.useInfo = { reset: "long-rest", uses: 1 };
            tempFeatures.push(holyNimbus);
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `subClass-${classIndex}`;
            feature.sourcePropertyValue = PaladinOathOfDevotion.name;
            feature.cardSource = PaladinOathOfDevotion.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {
        const characterClass = character.classes.find(c => c.value == "paladin");
        const tempSpells = [];

        if (characterClass.level >= 3) {
            tempSpells.push("protection-from-evil-and-good");
            tempSpells.push("sanctuary");
        }
        if (characterClass.level >= 5) {
            tempSpells.push("lesser-restoration");
            tempSpells.push("zone-of-truth");
        }
        if (characterClass.level >= 9) {
            tempSpells.push("beacon-of-hope");
            tempSpells.push("dispel-magic");
        }
        if (characterClass.level >= 13) {
            tempSpells.push("freedom-of-movement");
            tempSpells.push("guardian-of-faith");
        }
        if (characterClass.level >= 17) {
            tempSpells.push("commune");
            tempSpells.push("flame-strike");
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
            PaladinOathOfDevotion.#addSpell("protection-from-evil-and-good", allSpells, classSpellCastingInfo);
            PaladinOathOfDevotion.#addSpell("sanctuary", allSpells, classSpellCastingInfo);
        }
        if (characterClass.level >= 5) {
            PaladinOathOfDevotion.#addSpell("lesser-restoration", allSpells, classSpellCastingInfo);
            PaladinOathOfDevotion.#addSpell("zone-of-truth", allSpells, classSpellCastingInfo);
        }
        if (characterClass.level >= 9) {
            PaladinOathOfDevotion.#addSpell("beacon-of-hope", allSpells, classSpellCastingInfo);
            PaladinOathOfDevotion.#addSpell("dispel-magic", allSpells, classSpellCastingInfo);
        }
        if (characterClass.level >= 13) {
            PaladinOathOfDevotion.#addSpell("freedom-of-movement", allSpells, classSpellCastingInfo);
            PaladinOathOfDevotion.#addSpell("guardian-of-faith", allSpells, classSpellCastingInfo);
        }
        if (characterClass.level >= 17) {
            PaladinOathOfDevotion.#addSpell("commune", allSpells, classSpellCastingInfo);
            PaladinOathOfDevotion.#addSpell("flame-strike", allSpells, classSpellCastingInfo);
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
