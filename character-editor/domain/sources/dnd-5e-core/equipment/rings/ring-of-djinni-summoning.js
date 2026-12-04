
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class RingOfDjinniSummoning {

    static get name() { return "ring-of-djinni-summoning"; }
    static get title() { return "Ring of Djinni Summoning"; }
    static get category() { return "rings"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(RingOfDjinniSummoning, RingOfDjinniSummoning.#content); }
    static get properties() { return [{ name: "attunement" }]; }
    static get displayProperties() { return ["Legendary", "Requires attunement"]; }

    static getSelections(character, inventoryIndex) {
        return []
    }

    static getSelectionOptions(character, inventoryIndex, selectionName, sources) {
        return [];
    }

    static equip(character, inventoryIndex, allEquipment) {
        const item = character.equipment[inventoryIndex];
        item.properties = RingOfDjinniSummoning.properties;
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {

    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            tempFeatures.push(character.getFeatureCard(
                RingOfDjinniSummoning.name, RingOfDjinniSummoning.title, RingOfDjinniSummoning.#content));
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = RingOfDjinniSummoning.name;
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {

    }

    static #content = `
        <p>
            While wearing this ring, you can speak its command word as an action to summon a particular djinni from the Elemental Plane of Air. The djinni appears in an unoccupied space you choose within 120 feet of you. It remains as long as you concentrate (as if concentrating on a spell), to a maximum of 1 hour, or until it drops to 0 hit points. It then returns to its home plane.
        </p>
        <p>
            While summoned, the djinni is friendly to you and your companions. It obeys any commands you give it, no matter what language you use. If you fail to command it, the djinni defends itself against attackers but takes no other actions.
        </p>
        <p>
            After the djinni departs, it can't be summoned again for 24 hours, and the ring becomes nonmagical if the djinni dies.
        </p>
    `;

}
