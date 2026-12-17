
export class RogueAssassin {

    static get name() {
        return "rogue-assassin";
    }

    static get title() {
        return "Assassin";
    }

    static get htmlPath() {
        return "dnd-5e-core/sub-classes/rogue-assassin.html";
    }

    static get className() {
        return "rogue";
    }

    static getSelections(character, classIndex) {
        return [];
    }

    static getSelectionOptions(character, classIndex, selectionName, sources) {
        return [];
    }

    static applyModifiers(character, classIndex, targetFilters) {
        const modifiers = [];
        const level = Number(character.classes.find(c => c.value == "rogue").level);
        if (level >= 3) {
            modifiers.push({
                name: `${RogueAssassin.name}-tool-proficiency-disguise-kit`,
                title: "Tool proficiency",
                value: "disguise-kit",
                target: "tool-proficiency"
            });
            modifiers.push({
                name: `${RogueAssassin.name}-tool-proficiency-poisoners-kit`,
                title: "Tool proficiency",
                value: "poisoners-kit",
                target: "tool-proficiency"
            });
        }
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `subClass-${classIndex}`;
                modifier.sourcePropertyValue = RogueAssassin.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, classIndex) {
        // Assassinate
        // Infiltration Expertise
        // Impostor
        // Death Strike
        const tempFeatures = [];
        const level = Number(character.classes.find(c => c.value == "rogue").level);

        // Assassinate
        if (level >= 3) {
            const assassinateHtml = `
                <p>
                    You are at your deadliest when you get the drop on your enemies. You have advantage on attack rolls against any creature that hasn't taken a turn in the combat yet. In addition, any hit you score against a creature that is surprised is a critical hit.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${RogueAssassin.name}-assassinate`, "Assassinate", assassinateHtml));
        }

        // Infiltration Expertise
        if (level >= 9) {
            const infiltrationExpertiseHtml = `
                <p>
                    You can unfailingly create false identities for yourself. You must spend seven days and 25 gp to establish the history, profession, and affiliations for an identity. You can't establish an identity that belongs to someone else. For example, you might acquire appropriate clothing, letters of introduction, and official- looking certification to establish yourself as a member of a trading house from a remote city so you can insinuate yourself into the company of other wealthy merchants.
                </p>
                <p>
                    Thereafter, if you adopt the new identity as a disguise, other creatures believe you to be that person until given an obvious reason not to.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${RogueAssassin.name}-infiltration-expertise`, "Infiltration Expertise", infiltrationExpertiseHtml));
        }

        // Impostor
        if (level >= 13) {
            const imposterHtml = `
                <p>
                    You gain the ability to unerringly mimic another person's speech, writing, and behavior. You must spend at least three hours studying these three components of the person's behavior, listening to speech, examining handwriting, and observing mannerisms.
                </p>
                <p>
                    Your ruse is indiscernible to the casual observer. If a wary creature suspects something is amiss, you have advantage on any Charisma (Deception) check you make to avoid detection.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${RogueAssassin.name}-imposter`, "Impostor", imposterHtml));
        }

        // Use Magic Device
        if (level >= 13) {
            const useMagicDeviceHtml = `
                <p>
                    You have learned enough about the workings of magic that you can improvise the use of items even when they are not intended for you. You ignore all class, race, and level requirements on the use of magic items.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(`${RogueAssassin.name}-use-magic-device`, "Use Magic Device", useMagicDeviceHtml));
        }

        // Death Strike
        if (level >= 17) {
            const deathStrikeHtml = `
                <p>
                    You become a master of instant death. When you attack and hit a creature that is surprised, it must make a Constitution saving throw. On a failed save, double the damage of your attack against the creature.
                </p>
            `;
            const deathStrikeAttackInfo = character.getAttackInfo({ target: "dc", attackAbility: "dexterity", saveAbility: "constitution" });
            tempFeatures.push(character.getFeatureCard(
                `${RogueAssassin.name}-death-strike`, "Death Strike", deathStrikeHtml, RogueAssassin.title, deathStrikeAttackInfo));
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `subClass-${classIndex}`;
            feature.sourcePropertyValue = RogueAssassin.name;
            feature.cardSource = RogueAssassin.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {

    }

    static getSpellCastingInfo(character, allSpells, classSpellCastingInfo) {
        return classSpellCastingInfo;
    }
}
