
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class RingOfAnimalInfluence {

    static get name() { return "ring-of-animal-influence "; }
    static get title() { return "Ring of Animal Influence "; }
    static get category() { return "rings"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(RingOfAnimalInfluence, RingOfAnimalInfluence.#content); }
    static get properties() { return []; }
    static get displayProperties() { return ["Rare"]; }

    static getSelections(character, inventoryIndex) {
        return []
    }

    static getSelectionOptions(character, inventoryIndex, selectionName, sources) {
        return [];
    }

    static equip(character, inventoryIndex, allEquipment) {
        const item = character.equipment[inventoryIndex];
        item.properties = RingOfAnimalInfluence.properties;
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {

    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            const ringOfAnimalInfluence = character.getFeatureCard(
                RingOfAnimalInfluence.name, RingOfAnimalInfluence.title, RingOfAnimalInfluence.#content);
            ringOfAnimalInfluence.useInfo = { reset: "next-dawn", uses: 3 };
            tempFeatures.push(ringOfAnimalInfluence);
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = RingOfAnimalInfluence.name;
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {
        const item = character.equipment[inventoryIndex];
        if (item.isEquipped) {
            spells.push("animal-friendship");
            spells.push("fear");
            spells.push("speak-with-animals");
        }
    }

    static #content = `
        <p>
            This ring has 3 charges, and it regains 1d3 expended charges daily at dawn. While wearing the ring, you can use an action to expend 1 of its charges to cast one of the following spells:
            <ul>
                <li>Animal Friendship (save DC 13)</li>
                <li>Fear (save DC 13), targeting only beasts that have an Intelligence of 3 or lower</li>
                <li>Speak with Animals</li>
            </ul>
        </p>
    `;

}
