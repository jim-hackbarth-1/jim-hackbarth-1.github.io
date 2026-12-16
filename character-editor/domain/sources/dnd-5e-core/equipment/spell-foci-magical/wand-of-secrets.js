
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class WandOfSecrets {

    static get name() { return "wand-of-secrets"; }
    static get title() { return "Wand of Secrets"; }
    static get category() { return "spell-foci-magical"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(WandOfSecrets, WandOfSecrets.#content); }

    static get properties() {
        return [
            { name: "arcane-focus-title", value: WandOfSecrets.title },
            { name: "spell-classes", value: "sorcerer, warlock, wizard" }
        ];
    }

    static get displayProperties() {
        return ["Uncommon"];
    }

    static getSelections(character, inventoryIndex) {
        return []
    }

    static getSelectionOptions(character, inventoryIndex, selectionName, sources) {
        return [];
    }

    static equip(character, inventoryIndex, allEquipment) {
        const item = character.equipment[inventoryIndex];
        item.properties = WandOfSecrets.properties;
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {

    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            const wandOfSecrets = character.getFeatureCard(WandOfSecrets.name, WandOfSecrets.title, WandOfSecrets.#content);
            wandOfSecrets.useInfo = { reset: "next-dawn", uses: 3 };
            tempFeatures.push(wandOfSecrets);
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = WandOfSecrets.name
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {

    }

    static #content = `
        <p>
            The wand has 3 charges. While holding it, you can use an action to expend 1 of its charges, and if a secret door or trap is within 30 feet of you, the wand pulses and points at the one nearest to you. The wand regains 1d3 expended charges daily at dawn.
        </p>
    `;

}
