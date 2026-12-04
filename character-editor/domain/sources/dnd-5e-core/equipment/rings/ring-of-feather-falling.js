
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class RingOfFeatherFalling {

    static get name() { return "ring-of-feather-falling"; }
    static get title() { return "Ring of Feather Falling"; }
    static get category() { return "rings"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(RingOfFeatherFalling, RingOfFeatherFalling.#content); }
    static get properties() { return [{ name: "attunement" }]; }
    static get displayProperties() { return ["Rare", "Requires attunement"]; }

    static getSelections(character, inventoryIndex) {
        return []
    }

    static getSelectionOptions(character, inventoryIndex, selectionName, sources) {
        return [];
    }

    static equip(character, inventoryIndex, allEquipment) {
        const item = character.equipment[inventoryIndex];
        item.properties = RingOfFeatherFalling.properties;
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {

    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            tempFeatures.push(character.getFeatureCard(RingOfFeatherFalling.name, RingOfFeatherFalling.title, RingOfFeatherFalling.#content));
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = RingOfFeatherFalling.name;
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {

    }

    static #content = `
        <p>
            When you fall while wearing this ring, you descend 60 feet per round and take no damage from falling.
        </p>
    `;

}
