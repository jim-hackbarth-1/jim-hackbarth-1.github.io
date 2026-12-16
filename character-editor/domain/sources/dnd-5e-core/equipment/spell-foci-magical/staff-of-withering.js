
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class StaffOfWithering {

    static get name() { return "staff-of-withering"; }
    static get title() { return "Staff of Withering"; }
    static get category() { return "spell-foci-magical"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(StaffOfWithering, StaffOfWithering.#content); }

    static get properties() {
        return [
            { name: "arcane-focus-title", value: StaffOfWithering.title },
            { name: "spell-classes", value: "sorcerer, warlock, wizard" },
            { name: "attunement" },
            { name: "weapon-name", value: "quarterstaff" },
            { name: "weapon-title", value: StaffOfWithering.title },
            { name: "weapon-type", value: "simple-melee" },
            { name: "damage-dice", value: "1d6" },
            { name: "versatile-damage-dice", value: "1d8" },
            { name: "damage-type", value: "bludgeoning" },
            { name: "versatile" },
            { name: "polearm" }
        ];
    }

    static get displayProperties() {
        return [
            "Rare",
            "Requires attunement by a cleric, druid, or warlock",
            "Damage: 1d6 bludgeoning",
            "Simple melee weapon",
            "Properties: Versatile (1d8)"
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
        item.properties = [...StaffOfWithering.properties];
        item.properties.push({ name: "title", value: `${StaffOfWithering.title}` });
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {
        
    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            const staffOfWithering = character.getFeatureCard(StaffOfWithering.name, StaffOfWithering.title, StaffOfWithering.#content);
            staffOfWithering.useInfo = { reset: "next-dawn", uses: 3 };
            tempFeatures.push(staffOfWithering);

            const item = character.equipment[inventoryIndex];
            tempFeatures.push(character.getWeaponAttackCard(inventoryIndex, item));
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = StaffOfWithering.name
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {

    }

    static #content = `
        <p>
            The staff has 3 charges and regains 1d3 expended charges daily at dawn.
        </p>
        <p>
            The staff can be wielded as a magic quarterstaff. On a hit, it deals damage as a normal quarterstaff, and you can expend 1 charge to deal an extra 2d10 necrotic damage to the target. In addition, the target must succeed on a DC 15 Constitution saving throw or have disadvantage for 1 hour on any ability check or saving throw that uses Strength or Constitution.
        </p>
    `;

}
