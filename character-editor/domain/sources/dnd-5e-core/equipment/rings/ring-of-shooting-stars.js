
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class RingOfShootingStars {

    static get name() { return "ring-of-shooting-stars"; }
    static get title() { return "Ring of Shooting Stars"; }
    static get category() { return "rings"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(RingOfShootingStars, RingOfShootingStars.#content); }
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
        item.properties = RingOfShootingStars.properties;
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {

    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            const content = `
                <p>
                    While wearing this ring in dim light or darkness, you can cast Dancing Lights and Light from the ring at will. Casting either spell from the ring requires an action.
                </p>
                <p>
                    (Additional details under Supplemental Materials.)
                </p>
            `;
            const ringOfShootingStars = character.getFeatureCard(
                RingOfShootingStars.name, RingOfShootingStars.title, content);
            ringOfShootingStars.useInfo = { reset: "next-dawn", uses: 6 };
            tempFeatures.push(ringOfShootingStars);

            const supplement = character.getFeatureCard(
                RingOfShootingStars.name, RingOfShootingStars.title, RingOfShootingStars.#content);
            supplement.isSupplement = true;
            tempFeatures.push(supplement);
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = RingOfShootingStars.name;
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            spells.push("dancing-lights");
            spells.push("light");
            spells.push("faerie-fire");
        }
    }

    static #content = `
        <p>
            While wearing this ring in dim light or darkness, you can cast Dancing Lights and Light from the ring at will. Casting either spell from the ring requires an action.
        </p>
        <p>
            The ring has 6 charges for the following other properties. The ring regains 1d6 expended charges daily at dawn.
        </p>
        <p>
            <b>Faerie Fire.</b> You can expend 1 charge as an action to cast Faerie Fire from the ring.
        </p>
        <p>
            <b>Ball Lightning.</b> You can expend 2 charges as an action to create one to four 3-foot-diameter spheres of lightning. The more spheres you create, the less powerful each sphere is individually.
        </p>
        <p>
            Each sphere appears in an unoccupied space you can see within 120 feet of you. The spheres last as long as you concentrate (as if concentrating on a spell), up to 1 minute. Each sphere sheds dim light in a 30-foot radius.
        </p>
        <p>
            As a bonus action, you can move each sphere up to 30 feet, but no farther than 120 feet away from you. When a creature other than you comes within 5 feet of a sphere, the sphere discharges lightning at that creature and disappears. That creature must make a DC 15 Dexterity saving throw. On a failed save, the creature takes lightning damage based on the number of spheres you created.
        </p>
        <p>
            <table>
                <tr>
                    <td>Spheres</td>
                    <td>Lightning Damage</td>
                </tr>
                <tr>
                    <td>4</td>
                    <td>2d4</td>
                </tr>
                <tr>
                    <td>3</td>
                    <td>2d6</td>
                </tr>
                <tr>
                    <td>2</td>
                    <td>5d4</td>
                </tr>
                <tr>
                    <td>1</td>
                    <td>4d12</td>
                </tr>
            </table>
        </p>
        <p>
            <b>Shooting Stars.</b> You can expend 1 to 3 charges as an action. For every charge you expend, you launch a glowing mote of light from the ring at a point you can see within 60 feet of you. Each creature within a 15-foot cube originating from that point is showered in sparks and must make a DC 15 Dexterity saving throw. taking 5d4 fire damage on a failed save, or half as much damage on a successful one.
        </p>
    `;

}
