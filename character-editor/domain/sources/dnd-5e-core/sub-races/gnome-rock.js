
export class GnomeRock {

    static get name() {
        return "gnome-rock";
    }

    static get title() {
        return "Rock Gnome";
    }

    static get htmlPath() {
        return "dnd-5e-core/sub-races/gnome-rock.html";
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
            name: `${GnomeRock.name}-ability-score-modifier-constitution`,
            title: `${GnomeRock.title} ability score modifier`,
            value: 1,
            target: "ability-score:constitution"
        });
        modifiers.push({
            name: `${GnomeRock.name}-tool-proficiency`,
            title: "Tool proficiency",
            value: "tinkers-tools",
            target: "tool-proficiency"
        });
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = "sub-race";
                modifier.sourcePropertyValue = GnomeRock.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character) {
        const tempFeatures = [];

        // Artificer’s Lore
        const artificersLoreHtml = `
            <p>
                Whenever you make an Intelligence (History) check related to magic items, alchemical objects, or technological devices, you can add twice your proficiency bonus, instead of any proficiency bonus you normally apply.
            </p>
        `;
        tempFeatures.push(character.getFeatureCard(`${GnomeRock.name}-artificers-lore`, "Artificer’s Lore", artificersLoreHtml));

        // Tinker
        const tinkerHtml = `
            <p>
                Using tinker's tools, you can spend 1 hour and 10 gp worth of materials to construct a Tiny clockwork device (AC 5, 1 hp). The device ceases to function after 24 hours (unless you spend 1 hour repairing it to keep the device functioning), or when you use your action to dismantle it; at that time, you can reclaim the materials used to create it. You can have up to three such devices active at a time.
            </p>
            <p>When you create a device, choose one of the following options:</p>
            <p><i>Clockwork Toy.</i> This toy is a clockwork animal, monster, or person, such as a frog, mouse, bird, dragon, or soldier. When placed on the ground, the toy moves 5 feet across the ground on each of your turns in a random direction. It makes noises as appropriate to the creature it represents.</p>
            <p><i>Fire Starter.</i> The device produces a miniature flame, which you can use to light a candle, torch, or campfire. Using the device requires your action.</p>
            <p><i>Music Box.</i> When opened, this music box plays a single song at a moderate volume. The box stops playing when it reaches the song’s end or when it is closed.</p>
        `;
        tempFeatures.push(character.getFeatureCard(`${GnomeRock.name}-tinker`, "Tinker", tinkerHtml));

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "subRace";
            feature.sourcePropertyValue = GnomeRock.name;
            feature.cardSource = GnomeRock.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character) {

    }

}
