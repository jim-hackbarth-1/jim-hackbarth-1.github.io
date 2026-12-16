
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class StaffOfSwarmingInsects {

    static get name() { return "staff-of-swarming-insects"; }
    static get title() { return "Staff of Swarming Insects"; }
    static get category() { return "spell-foci-magical"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(StaffOfSwarmingInsects, StaffOfSwarmingInsects.#content); }

    static get properties() {
        return [
            { name: "arcane-focus-title", value: StaffOfSwarmingInsects.title },
            { name: "spell-classes", value: "sorcerer, warlock, wizard" },
            { name: "attunement" }
        ];
    }

    static get displayProperties() {
        return [
            "Rare",
            "Requires attunement by a bard, cleric, druid, sorcerer, warlock, or wizard"
        ];
    }

    static getSelections(character, inventoryIndex) {
        return []
    }

    static getSelectionOptions(character, inventoryIndex, selectionName, sources) {
        return [];
    }

    static equip(character, inventoryIndex, allEquipment) {
        const item = character.equipment[inventoryIndex];
        item.properties = StaffOfSwarmingInsects.properties;
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {

    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            const staffOfSwarmingInsects = character.getFeatureCard(StaffOfSwarmingInsects.name, StaffOfSwarmingInsects.title, StaffOfSwarmingInsects.#content);
            staffOfSwarmingInsects.useInfo = { reset: "next-dawn", uses: 10 };
            tempFeatures.push(staffOfSwarmingInsects);
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = StaffOfSwarmingInsects.name
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            spells.push("giant-insect");
            spells.push("insect-plague");
        }
    }

    static #content = `
        <p>
            This staff has 10 charges and regains 1d6 + 4 expended charges daily at dawn. If you expend the last charge, roll a d20. On a 1, a swarm of insects consumes and destroys the staff, then disperses.
        </p>
        <p>
            Spells. While holding the staff, you can use an action to expend some of its charges to cast one of the following spells from it, using your spell save DC: Giant Insect (4 charges) or Insect Plague (5 charges).
        </p>
        <p>
            Insect Cloud. While holding the staff, you can use an action and expend 1 charge to cause a swarm of harmless flying insects to spread out in a 30-foot radius from you. The insects remain for 10 minutes, making the area heavily obscured for creatures other than you. The swarm moves with you, remaining centered on you. A wind of at least 10 miles per hour disperses the swarm and ends the effect.
        </p>
    `;

}
