
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class RodOfAlertness {

    static get name() { return "rod-of-alertness"; }
    static get title() { return "Rod of Alertness"; }
    static get category() { return "spell-foci-magical"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(RodOfAlertness, RodOfAlertness.#content); }

    static get properties() {
        return [
            { name: "arcane-focus-title", value: RodOfAlertness.title },
            { name: "spell-classes", value: "sorcerer, warlock, wizard" },
            { name: "attunement" }
        ];
    }

    static get displayProperties() {
        return ["Very rare", "Requires attunement"];
    }

    static getSelections(character, inventoryIndex) {
        return []
    }

    static getSelectionOptions(character, inventoryIndex, selectionName, sources) {
        return [];
    }

    static equip(character, inventoryIndex, allEquipment) {
        const item = character.equipment[inventoryIndex];
        item.properties = RodOfAlertness.properties;
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {

    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            const supplement = character.getFeatureCard(RodOfAlertness.name, RodOfAlertness.title, RodOfAlertness.#content);
            supplement.isSupplement = true;
            tempFeatures.push(supplement);
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = RodOfAlertness.name
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            spells.push("detect-evil-and-good");
            spells.push("detect-magic");
            spells.push("detect-poison-and-disease");
            spells.push("see-invisibility");
        }
    }

    static #content = `
        <p>
            This rod has a flanged head and the following properties:
            <ul>
                <li><b>Alertness.</b> While holding this rod, you have advantage on Wisdom (Perception) checks and on rolls for initiative.</li>
                <li><b>Spells.</b> While holding the rod, you can use an action to cast one of the following spells from it: Detect Evil and Good, Detect Magic, Detect Poison and Disease, or See Invisibility.</li>
                <li><b>Protective Aura.</b> As an action, you can plant the shaft end of the rod in the ground, whereupon the rod's head sheds bright light in a 60-foot radius and dim light for an additional 60 feet. While in that bright light, you and any creature that is friendly to you gain a +1 bonus to AC and saving throws and can sense the location of any invisible hostile creature that is also in the bright light.</li>
            </ul>
        </p>
        <p>
            The rod's head stops glowing and the effect ends after 10 minutes, or when a creature uses an action to pull the rod from the ground. This property can't be used again until the next dawn.
        </p>
    `;

}
