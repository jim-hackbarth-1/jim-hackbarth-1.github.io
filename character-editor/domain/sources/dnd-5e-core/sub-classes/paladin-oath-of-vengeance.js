
export class PaladinOathOfVengeance{

    static get name() {
        return "paladin-oath-of-vengeance";
    }

    static get title() {
        return "Oath of Vengeance";
    }

    static get htmlPath() {
        return "dnd-5e-core/sub-classes/paladin-oath-of-vengeance.html";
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
            // Abjure Enemy
            const abjureEnemyHtml = `
                <p>
                    As an action, you present your holy symbol and speak a prayer of denunciation, using your Channel Divinity. Choose one creature within 60 feet of you that you can see. That creature must make a Wisdom saving throw, unless it is immune to being frightened. Fiends and undead have disadvantage on this saving throw.
                </p>
                <p>
                    On a failed save, the creature is frightened for 1 minute or until it takes any damage. While frightened, the creature's speed is 0, and it can't benefit from any bonus to its speed.
                </p>
                <p>
                    On a successful save, the creature's speed is halved for 1 minute or until the creature takes any damage.
                </p>
            `;
            const abjureEnemyAttack = character.getAttackInfo({ target: "dc", attackAbility: "charisma", saveAbility: "wisdom" });
            tempFeatures.push(character.getFeatureCard(
                `${PaladinOathOfVengeance.name}-abjure-enemy`, "Channel Divinity: Abjure Enemy", abjureEnemyHtml, PaladinOathOfVengeance.title, abjureEnemyAttack));

            // Vow of Enmity
            const vowOfEnmityHtml = `
                <p>
                    As a bonus action, you can utter a vow of enmity against a creature you can see within 10 feet of you, using your Channel Divinity. You gain advantage on attack rolls against the creature for 1 minute or until it drops to 0 hit points or falls unconscious.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${PaladinOathOfVengeance.name}-vow-of-enmity`, "Channel Divinity: Vow of Enmity", vowOfEnmityHtml));
        }

        // Relentless Avenger
        if (level >= 7) {
            const relentlessAvengerHtml = `
                <p>
                    Your supernatural focus helps you close off a foe's retreat. When you hit a creature with an opportunity attack, you can move up to half your speed immediately after the attack and as part of the same reaction. This movement doesn't provoke opportunity attacks.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${PaladinOathOfVengeance.name}-relentless-avenger`, "Relentless Avenger", relentlessAvengerHtml));
        }

        // Soul of Vengeance
        if (level >= 15) {
            const soulOfVengeanceHtml = `
                <p>
                    The authority with which you speak your Vow of Enmity gives you greater power over your foe. When a creature under the effect of your Vow of Enmity makes an attack, you can use your reaction to make a melee weapon attack against that creature if it is within range.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${PaladinOathOfVengeance.name}-soul-of-vengeance`, "Soul of Vengeance", soulOfVengeanceHtml));
        }

        // Avenging Angel
        if (level >= 20) {
            const avengingAngelHtml = `
                <p>
                    You can assume the form of an angelic avenger. Using your action, you undergo a transformation. For 1 hour, you gain the following benefits:
                    <ul>
                        <li>Wings sprout from your back and grant you a flying speed of 60 feet.</li>
                        <li>You emanate an aura of menace in a 30-foot radius. The first time any enemy creature enters the aura or starts its turn there during a battle, the creature must succeed on a Wisdom saving throw or become frightened of you for 1 minute or until it takes any damage. Attack rolls against the frightened creature have advantage.</li>
                    </ul>
                </p>
                <p>
                    Once you use this feature, you can't use it again until you finish a long rest.
                </p>
            `;
            const avengingAngelAttack = character.getAttackInfo({ target: "dc", attackAbility: "charisma", saveAbility: "wisdom" });
            const avengingAngel = character.getFeatureCard(
                `${PaladinOathOfVengeance.name}-avenging-angel`, "Avenging Angel", avengingAngelHtml, PaladinOathOfVengeance.title, avengingAngelAttack);
            avengingAngel.useInfo = { reset: "long-rest", uses: 1 };
            tempFeatures.push(avengingAngel);
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `subClass-${classIndex}`;
            feature.sourcePropertyValue = PaladinOathOfVengeance.name;
            feature.cardSource = PaladinOathOfVengeance.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {
        const characterClass = character.classes.find(c => c.value == "paladin");
        const tempSpells = [];

        if (characterClass.level >= 3) {
            tempSpells.push("bane");
            tempSpells.push("hunters-mark");
        }
        if (characterClass.level >= 5) {
            tempSpells.push("hold-person");
            tempSpells.push("misty-step");
        }
        if (characterClass.level >= 9) {
            tempSpells.push("haste");
            tempSpells.push("protection-from-energy");
        }
        if (characterClass.level >= 13) {
            tempSpells.push("banishment");
            tempSpells.push("dimension-door");
        }
        if (characterClass.level >= 17) {
            tempSpells.push("hold-monster");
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
            PaladinOathOfVengeance.#addSpell("bane", allSpells, classSpellCastingInfo);
            PaladinOathOfVengeance.#addSpell("hunters-mark", allSpells, classSpellCastingInfo);
        }
        if (characterClass.level >= 5) {
            PaladinOathOfVengeance.#addSpell("hold-person", allSpells, classSpellCastingInfo);
            PaladinOathOfVengeance.#addSpell("misty-step", allSpells, classSpellCastingInfo);
        }
        if (characterClass.level >= 9) {
            PaladinOathOfVengeance.#addSpell("haste", allSpells, classSpellCastingInfo);
            PaladinOathOfVengeance.#addSpell("protection-from-energy", allSpells, classSpellCastingInfo);
        }
        if (characterClass.level >= 13) {
            PaladinOathOfVengeance.#addSpell("banishment", allSpells, classSpellCastingInfo);
            PaladinOathOfVengeance.#addSpell("dimension-door", allSpells, classSpellCastingInfo);
        }
        if (characterClass.level >= 17) {
            PaladinOathOfVengeance.#addSpell("hold-monster", allSpells, classSpellCastingInfo);
            PaladinOathOfVengeance.#addSpell("scrying", allSpells, classSpellCastingInfo);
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
