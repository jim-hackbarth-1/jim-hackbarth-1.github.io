
export class GnomeShadow {

    static get name() {
        return "gnome-shadow";
    }

    static get title() {
        return "Shadow Gnome";
    }

    static get htmlPath() {
        return "lands-of-aedun/sub-races/gnome-shadow.html";
    }

    static get race() {
        return "gnome";
    }

    static getSelections(character) {
        return [];
    }

    static getSelectionOptions(character, selectionName, sources) {
        return [];
    }

    static applyModifiers(character, targetFilters) {
        const modifiers = [];
        modifiers.push({
            name: `${GnomeShadow.name}-ability-score-modifier-wisdom`,
            title: `${GnomeShadow.title} ability score modifier`,
            value: 1,
            target: "ability-score:wisdom"
        });
        modifiers.push({
            name: `${GnomeShadow.name}-skill-bonus-perception`,
            title: "Skill modifier",
            value: 5,
            target: "skill:perception"
        });
        modifiers.push({
            name: `${GnomeShadow.name}-skill-bonus-stealth`,
            title: "Skill modifier",
            value: 5,
            target: "skill:stealth"
        });
        modifiers.push({
            name: `${GnomeShadow.name}-languages-common`,
            title: "Language",
            value: { value: "common", text: "Common" },
            target: "language"
        });
        modifiers.push({
            name: `${GnomeShadow.name}-languages-shadow-talk`,
            title: "Language",
            value: { value: "shadow-talk", text: "Shadow Talk" },
            target: "language"
        });
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = "sub-race";
                modifier.sourcePropertyValue = GnomeShadow.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character) {
        const tempFeatures = [];

        // Shadow walk
        const shadowWalkHtml = `
            <p>
                As an action, you may become invisible.  The invisibility lasts until you attack or cast a spell.  After using Shadow walk, it can’t be used again until after completing a short or long rest.
            </p>
        `;
        const shadowWalk = character.getFeatureCard(`${GnomeShadow.name}-shadow-walk`, "Shadow walk", shadowWalkHtml);
        shadowWalk.useInfo = { reset: "short-rest", uses: 1 };
        tempFeatures.push(shadowWalk);

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "subRace";
            feature.sourcePropertyValue = GnomeShadow.name;
            feature.cardSource = GnomeShadow.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character) {

    }

}
