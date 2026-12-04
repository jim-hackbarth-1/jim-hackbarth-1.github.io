
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class RingOfTelekinesis {

    static get name() { return "ring-of-telekinesis"; }
    static get title() { return "Ring of Telekinesis"; }
    static get category() { return "rings"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(RingOfTelekinesis, RingOfTelekinesis.#content); }
    static get properties() { return [{ name: "attunement" }]; }
    static get displayProperties() { return ["Very rare", "Requires attunement"]; }

    static getSelections(character, inventoryIndex) {
        return []
    }

    static getSelectionOptions(character, inventoryIndex, selectionName, sources) {
        return [];
    }

    static equip(character, inventoryIndex, allEquipment) {
        const item = character.equipment[inventoryIndex];
        item.properties = RingOfTelekinesis.properties;
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {

    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            tempFeatures.push(character.getFeatureCard(RingOfTelekinesis.name, RingOfTelekinesis.title, RingOfTelekinesis.#content));
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = RingOfTelekinesis.name;
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            spells.push("telekinesis");
        }
    }

    static #content = `
        <p>
            While wearing this ring, you can cast the Telekinesis spell at will, but you can target only objects that aren't being worn or carried.
        </p>
    `;

}
