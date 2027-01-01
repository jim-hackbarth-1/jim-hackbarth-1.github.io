
export class WarlockTheGreatOldOne {

    static get name() {
        return "warlock-the-great-old-one";
    }

    static get title() {
        return "The Great Old One";
    }

    static get htmlPath() {
        return "dnd-5e-core/sub-classes/warlock-the-great-old-one.html";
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
            name: `${WarlockTheGreatOldOne.name}-expanded-spell-list`,
            title: "Expanded spell list",
            value: "dissonant-whispers,tashas-hideous-laughter,detect-thoughts,phantasmal-force,clairvoyance,sending,dominate-beast,evards-black-tentacles,dominate-person,telekinesis",
            target: "expanded-spell-list"
        });
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `subClass-${classIndex}`;
                modifier.sourcePropertyValue = WarlockTheGreatOldOne.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, classIndex) {
        const tempFeatures = [];
        const level = Number(character.classes.find(c => c.value == "warlock").level);

        // Awakened Mind
        if (level >= 1) {
            const awakenedMindHtml = `
                <p>
                    Your alien knowledge gives you the ability to touch the minds of other creatures. You can telepathically speak to any creature you can see within 30 feet of you. You don't need to share a language with the creature for it to understand your telepathic utterances, but the creature must be able to understand at least one language.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${WarlockTheGreatOldOne.name}-awakened-mind`, "Awakened Mind", awakenedMindHtml));
        }

        // Entropic Ward
        if (level >= 6) {
            const entropicWardHtml = `
                <p>
                    You learn to magically ward yourself against attack and to turn an enemy's failed strike into good luck for yourself. When a creature makes an attack roll against you, you can use your reaction to impose disadvantage on that roll. If the attack misses you, your next attack roll against the creature has advantage if you make it before the end of your next turn.
                </p>
                <p>
                    Once you use this feature, you can't use it again until you finish a short or long rest.
                </p>
            `;
            const entropicWard = character.getFeatureCard(
                `${WarlockTheGreatOldOne.name}-entropic-ward`, "Entropic Ward", entropicWardHtml);
            entropicWard.useInfo = { reset: "short-rest", uses: 1 };
            tempFeatures.push(entropicWard);
        }

        // Thought Shield
        if (level >= 10) {
            const thoughtShieldHtml = `
                <p>
                    Your thoughts can't be read by telepathy or other means unless you allow it. You also have resistance to psychic damage, and whenever a creature deals psychic damage to you, that creature takes the same amount of damage that you do.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${WarlockTheGreatOldOne.name}-thought-shield`, "Thought Shield", thoughtShieldHtml));
        }

        // Create Thrall
        if (level >= 14) {
            const createThrallHtml = `
                <p>
                    You gain the ability to infect a humanoid's mind with the alien magic of your patron. You can use your action to touch an incapacitated humanoid. That creature is then charmed by you until a Remove Curse spell is cast on it, the charmed condition is removed from it, or you use this feature again.
                </p>
                <p>
                    You can communicate telepathically with the charmed creature as long as the two of you are on the same plane of existence.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${WarlockTheGreatOldOne.name}-create-thrall`, "Create Thrall", createThrallHtml));
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `subClass-${classIndex}`;
            feature.sourcePropertyValue = WarlockTheGreatOldOne.name;
            feature.cardSource = WarlockTheGreatOldOne.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {

    }

    static getSpellCastingInfo(character, allSpells, classSpellCastingInfo) {
        return classSpellCastingInfo;
    }

}
