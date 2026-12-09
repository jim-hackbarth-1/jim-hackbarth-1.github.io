/*
Scroll, rare

Each scroll of protection works against a specific type of creature chosen by the DM or determined randomly by rolling on the following table.

d100	Creature Type
01-10	Aberrations
11-20	Beasts
21-30	Celestials
31-40	Elementals
41-50	Fey
51-60	Fiends
61-70	Plants
81-00	Undead
Using an action to read the scroll encloses you in a invisible barrier that extends from you to form a 5-foot-radius, 10-foot-high cylinder. For 5 minutes, this barrier prevents creatures of the specified type from entering or affecting anything within the cylinder.

The cylinder moves with you and remains centered on you. However, if you move in such a way that a creature of the specified type would be inside the cylinder, the effect ends.

A creature can attempt to overcome the barrier by using an action to make a DC 15 Charisma check. On a success, the creature ceases to be affected by the barrier.

*/


import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class ScrollOfProtection {

    static get name() { return "scroll-of-protection"; }
    static get title() { return "Scroll of Protection"; }
    static get category() { return "scrolls"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(ScrollOfProtection, ScrollOfProtection.#content); }
    static get properties() { return []; }
    static get displayProperties() { return ["Rare"]; }

    static getSelections(character, inventoryIndex) {
        const selections = [];
        const item = character.equipment[inventoryIndex];
        selections.push(character.getSelection(item.selections, "creature-type", "Creature type", 1));
        return selections;
    }

    static getSelectionOptions(character, inventoryIndex, selectionName, sources) {
        let options = [];
        const item = character.equipment[inventoryIndex];
        if (selectionName == "creature-type") {
            let creatureTypes = [...ScrollOfProtection.#creatureTypes];
            const selectedValues = item.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(creatureTypes, selectedValues, [], "Creature type (choose 1) ...");
        }
        return options;
    }

    static equip(character, inventoryIndex, allEquipment) {
        const item = character.equipment[inventoryIndex];
        let title = ScrollOfProtection.title;
        const selectedCreatureTypes = item.selections.find(s => s.name == "creature-type")?.values ?? [];
        if (selectedCreatureTypes.length > 0 && selectedCreatureTypes[0].value) {
            title = `${title} (${selectedCreatureTypes[0].text})`;
        }
        item.properties = [...ScrollOfProtection.properties];
        item.properties.push({ name: "title", value: title });
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {
        
    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            let content = "";
            const item = character.equipment[inventoryIndex];
            const selectedCreatureTypes = item.selections.find(s => s.name == "creature-type")?.values ?? [];
            let title = ScrollOfProtection.title;
            let name = ScrollOfProtection.name;
            if (selectedCreatureTypes.length > 0 && selectedCreatureTypes[0].value) {
                content = `
                    <p>
                        Using an action to read the scroll encloses you in a invisible barrier that extends from you to form a 5-foot-radius, 10-foot-high cylinder. For 5 minutes, this barrier prevents ${selectedCreatureTypes[0].text} from entering or affecting anything within the cylinder.
                    </p>
                    <p>
                        The cylinder moves with you and remains centered on you. However, if you move in such a way that an affected creature would be inside the cylinder, the effect ends.
                    </p>
                    <p>
                        A creature can attempt to overcome the barrier by using an action to make a DC 15 Charisma check. On a success, the creature ceases to be affected by the barrier.
                    </p>
                `;
                title = `${ScrollOfProtection.title} - ${selectedCreatureTypes[0].text}`;
                name = `${ScrollOfProtection.name}-${selectedCreatureTypes[0].value}`;
            }
            if (content) {
                tempFeatures.push(character.getFeatureCard(name, title, content));
            }
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = ScrollOfProtection.name;
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {

    }

    static #content = `
        <p>
            Each scroll of protection works against a specific type of creature chosen by the DM or determined randomly by rolling on the following table.
            <table>
                <tr>
                    <td>d100</td>
                    <td>Creature Type</td>
                </tr>
                <tr>
                    <td>01-10</td>
                    <td>Aberrations</td>
                </tr>
                <tr>
                    <td>11-20</td>
                    <td>Beasts</td>
                </tr>
                <tr>
                    <td>21-30</td>
                    <td>Celestials</td>
                </tr>
                <tr>
                    <td>31-40</td>
                    <td>Elementals</td>
                </tr>
                <tr>
                    <td>41-50</td>
                    <td>Fey</td>
                </tr>
                <tr>
                    <td>51-60</td>
                    <td>Fiends</td>
                </tr>
                <tr>
                    <td>61-70</td>
                    <td>Plants</td>
                </tr>
                <tr>
                    <td>81-00</td>
                    <td>Undead</td>
                </tr>
            </table>
        </p>
        <p>
            Using an action to read the scroll encloses you in a invisible barrier that extends from you to form a 5-foot-radius, 10-foot-high cylinder. For 5 minutes, this barrier prevents creatures of the specified type from entering or affecting anything within the cylinder.
        </p>
        <p>
            The cylinder moves with you and remains centered on you. However, if you move in such a way that a creature of the specified type would be inside the cylinder, the effect ends.
        </p>
        <p>
            A creature can attempt to overcome the barrier by using an action to make a DC 15 Charisma check. On a success, the creature ceases to be affected by the barrier.
        </p>
    `;

    static #creatureTypes = [
        { name: "aberrations", title: "Aberrations" },
        { name: "beasts", title: "Beasts" },
        { name: "celestials", title: "Celestials" },
        { name: "elementals", title: "Elementals" },
        { name: "fey", title: "Fey" },
        { name: "fiends", title: "Fiends" },
        { name: "plants", title: "Plants" },
        { name: "undead", title: "Undead" }
    ];

}
