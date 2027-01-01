
export class WarlockTheFiend {

    static get name() {
        return "warlock-the-fiend";
    }

    static get title() {
        return "The Fiend";
    }

    static get htmlPath() {
        return "dnd-5e-core/sub-classes/warlock-the-fiend.html";
    }

    static get className() {
        return "warlock";
    }

    static getSelections(character, classIndex) {
        return [];
    }

    static getSelectionOptions(character, classIndex, selectionName, sources) {
        return [];
    }

    static applyModifiers(character, classIndex, targetFilters) {
        const modifiers = [];
        modifiers.push({
            name: `${WarlockTheFiend.name}-expanded-spell-list`,
            title: "Expanded spell list",
            value: "burning-hands,command,blindness-deafness,scorching-ray,fireball,stinking-cloud,fire-shield,wall-of-fire,flame-strike,hallow",
            target: "expanded-spell-list"
        });
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `subClass-${classIndex}`;
                modifier.sourcePropertyValue = WarlockTheFiend.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, classIndex) {
        const tempFeatures = [];
        const level = Number(character.classes.find(c => c.value == "warlock").level);
        const charismaModifier = Number(character.getAbilityScoreModifier("charisma"));
        let modifier = level + charismaModifier;
        if (modifier < 1) {
            modifier = 1;
        }

        // Dark One's Blessing
        if (level >= 1) {
            const darkOnesBlessingHtml = `
                <p>
                    When you reduce a hostile creature to 0 hit points, you gain ${modifier} temporary hit points.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${WarlockTheFiend.name}-dark-ones-blessing`, "Dark One's Blessing", darkOnesBlessingHtml));
        }

        // Dark One's Own Luck
        if (level >= 6) {
            const darkOnesOwnLuckHtml = `
                <p>
                    You can call on your patron to alter fate in your favor. When you make an ability check or a saving throw, you can use this feature to add a d10 to your roll. You can do so after seeing the initial roll but before any of the roll's effects occur.
                </p>
                <p>
                    Once you use this feature, you can't use it again until you finish a short or long rest.
                </p>
            `;
            const darkOnesOwnLuck = character.getFeatureCard(
                `${WarlockTheFiend.name}-dark-ones-own-luck`, "Dark One's Own Luck", darkOnesOwnLuckHtml);
            darkOnesOwnLuck.useInfo = { reset: "short-rest", uses: 1 };
            tempFeatures.push(darkOnesOwnLuck);
        }

        // Fiendish Resilience
        if (level >= 10) {
            const fiendishResilienceHtml = `
                <p>
                    You can choose one damage type when you finish a short or long rest. You gain resistance to that damage type until you choose a different one with this feature. Damage from magical weapons or silver weapons ignores this resistance.
                </p>
            `;
            const fiendishResilience = character.getFeatureCard(
                `${WarlockTheFiend.name}-fiendish-resilience`, "Fiendish Resilience", fiendishResilienceHtml);
            fiendishResilience.useInfo = { reset: "short-rest", uses: 1 };
            tempFeatures.push(fiendishResilience);
        }

        // Hurl Through Hell
        if (level >= 14) {
            const hurlThroughHellHtml = `
                <p>
                    When you hit a creature with an attack, you can use this feature to instantly transport the target through the lower planes. The creature disappears and hurtles through a nightmare landscape.
                </p>
                <p>
                    At the end of your next turn, the target returns to the space it previously occupied, or the nearest unoccupied space. If the target is not a fiend, it takes 10d10 psychic damage as it reels from its horrific experience.
                </p>
                <p>
                    Once you use this feature, you can't use it again until you finish a long rest.
                </p>
            `;
            const hurlThroughHell = character.getFeatureCard(
                `${WarlockTheFiend.name}-hurl-through-hell`, "Hurl Through Hell", hurlThroughHellHtml);
            hurlThroughHell.useInfo = { reset: "long-rest", uses: 1 };
            tempFeatures.push(hurlThroughHell);
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `subClass-${classIndex}`;
            feature.sourcePropertyValue = WarlockTheFiend.name;
            feature.cardSource = WarlockTheFiend.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {

    }

    static getSpellCastingInfo(character, allSpells, classSpellCastingInfo) {
        return classSpellCastingInfo;
    }
}
