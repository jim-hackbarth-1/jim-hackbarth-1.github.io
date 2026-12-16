
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class InstrumentOfTheBards {

    static get name() { return "instrument-of-the-bards"; }
    static get title() { return "Instrument of the Bards"; }
    static get category() { return "spell-foci-magical"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(InstrumentOfTheBards, InstrumentOfTheBards.#content); }

    static get properties() {
        return [
            { name: "arcane-focus-title", value: InstrumentOfTheBards.title + " (spell focus)" },
            { name: "spell-classes", value: "bard" },
            { name: "musical-instrument" },
            { name: "attunement" }
        ];
    }

    static get displayProperties() {
        return ["Rarity varies", "Requires attunement by a bard"];
    }

    static getSelections(character, inventoryIndex) {
        const selections = [];
        const item = character.equipment[inventoryIndex];
        selections.push(character.getSelection(item.selections, "instrument", "Instrument", 1));
        return selections;
    }

    static getSelectionOptions(character, inventoryIndex, selectionName, sources) {
        let options = [];
        const item = character.equipment[inventoryIndex];
        if (selectionName == "instrument") {
            let instruments = [...InstrumentOfTheBards.#instruments];
            const selectedValues = item.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(instruments, selectedValues, [], "Instrument (choose 1) ...");
        }
        return options;
    }

    static equip(character, inventoryIndex, allEquipment) {
        const item = character.equipment[inventoryIndex];
        let title = InstrumentOfTheBards.title;
        const instrument = InstrumentOfTheBards.#getInstrument(character, inventoryIndex);
        if (instrument) {
            title = `${title} (${instrument.title})`;
        }
        item.properties = [...InstrumentOfTheBards.properties];
        item.properties.push({ name: "title", value: title });
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {

    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            let name = InstrumentOfTheBards.name;
            let title = InstrumentOfTheBards.title;
            let content = "";
            const instrument = InstrumentOfTheBards.#getInstrument(character, inventoryIndex);
            if (instrument) {
                let spells = [...instrument.spells];
                for (const spell of InstrumentOfTheBards.#allSpells) {
                    spells.push(spell);
                }
                spells = InstrumentOfTheBards.#sort(spells, "text").map(s => s.text);
                const spellDisplayList = `<ul><li>${spells.join("</li><li>")}</li></ul>`
                content = `
                    <p>
                        The ${instrument.title} is an exquisite example of its kind, superior to an ordinary instrument in every way. A creature that attempts to play the instrument without being attuned to it must succeed on a DC 15 Wisdom saving throw or take 2d4 psychic damage.
                    </p>
                    <p>
                        You can use an action to play the instrument and cast one of the following spells: 
                        ${spellDisplayList}
                    </p>
                    <p>
                        Once the instrument has been used to cast a spell, it can't be used to cast that spell again until the next dawn. The spells use your spellcasting ability and spell save DC.
                    </p>
                    <p>
                        You can play the instrument while casting a spell that causes any of its targets to be charmed on a failed saving throw, thereby imposing disadvantage on the save. This effect applies only if the spell has a somatic or a material component.
                    </p>
                `;
                title = `${InstrumentOfTheBards.title} - ${instrument.title}`;
                name = `${InstrumentOfTheBards.name}-${instrument.name}`; 
            }
            if (content) {
                tempFeatures.push(character.getFeatureCard(name, title, content));
            }
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = InstrumentOfTheBards.name;
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            const instrument = InstrumentOfTheBards.#getInstrument(character, inventoryIndex);
            if (instrument) {
                for (const spell of instrument.spells) {
                    spells.push(spell.value);
                }
                for (const spell of InstrumentOfTheBards.#allSpells) {
                    spells.push(spell.value);
                }
            }
        }
    }

    static #content = `
        <p>
            An instrument of the bards is an exquisite example of its kind, superior to an ordinary instrument in every way. Seven types of these instruments exist, each named after a legendary bard college. The following table lists the spells common to all instruments, as well as the spells specific to each one and its rarity. A creature that attempts to play the instrument without being attuned to it must succeed on a DC 15 Wisdom saving throw or take 2d4 psychic damage.
        </p>
        <p>
            You can use an action to play the instrument and cast one of its spells. Once the instrument has been used to cast a spell, it can't be used to cast that spell again until the next dawn. The spells use your spellcasting ability and spell save DC.
        </p>
        <p>
            You can play the instrument while casting a spell that causes any of its targets to be charmed on a failed saving throw, thereby imposing disadvantage on the save. This effect applies only if the spell has a somatic or a material component.
        </p>
        <p>
            <table>
                <tr>
                    <th>Instrument</th>
                    <th>Rarity</th>
                    <th>Spells</th></tr>
                <tr>
                    <td>All</td>
                    <td>-</td>
                    <td>Fly, Invisibility, Levitate, Protection from Evil and Good, plus the spells listed for the particular instrument</td>
                </tr>
                <tr>
                    <td>Anstruth harp</td>
                    <td>Very rare</td>
                    <td>Control Weather, Cure Wounds (5th level), Wall of Thorns</td>
                </tr>
                <tr>
                    <td>Canaith mandolin</td>
                    <td>Rare</td>
                    <td>Cure Wounds (3rd level), Dispel Magic, Protection from Energy (lightning only)</td>
                </tr>
                <tr>
                    <td>Cli lyre</td>
                    <td>Rare</td>
                    <td>Stone Shape, Wall of Fire, Wind Wall</td>
                </tr>
                <tr>
                    <td>Doss lute</td>
                    <td>Uncommon</td>
                    <td>Animal Friendship, Protection from Energy (fire only), Protection from Poison</td>
                </tr>
                <tr>
                    <td>Fochlucan bandore</td>
                    <td>Uncommon</td>
                    <td>Entangle, Faerie Fire, Shillelagh, Speak with Animals</td>
                </tr>
                <tr>
                    <td>Mac-Fuirmidh cittern</td>
                    <td>Uncommon</td>
                    <td>Barkskin, Cure Wounds, Fog Cloud</td>
                </tr>
                <tr>
                    <td>Ollamh harp</td>
                    <td>Legendary</td>
                    <td>Confusion, Control Weather, Fire Storm</td>
                </tr>
            </table>
        </p>
    `;

    static #instruments = [
        {
            name: "anstruth-harp",
            title: "Anstruth harp",
            spells: [
                { value: "control-weather", text: "Control Weather" },
                { value: "cure-wounds", text: "Cure Wounds" },
                { value: "wall-of-thorns", text: "Wall of Thorns" }
            ]
        },
        {
            name: "canaith-mandolin",
            title: "Canaith mandolin",
            spells: [
                { value: "cure-wounds", text: "Cure Wounds" },
                { value: "dispel-magic", text: "Dispel Magic" },
                { value: "protection-from-energy", text: "Protection from Energy" }
            ]
        },
        {
            name: "cli-lyre",
            title: "Cli lyre",
            spells: [
                { value: "stone-shape", text: "Stone Shape" },
                { value: "wall-of-fire", text: "Wall of Fire" },
                { value: "wind-wall", text: "Wind Wall" }
            ]
        },
        {
            name: "doss-lute",
            title: "Doss lute",
            spells: [
                { value: "animal-friendship", text: "Animal Friendship" },
                { value: "protection-from-energy", text: "Protection from Energy" },
                { value: "protection-from-poison", text: "Protection from Poison" }
            ]
        },
        {
            name: "fochlucan-bandore",
            title: "Fochlucan bandore",
            spells: [
                { value: "entangle", text: "Entangle" },
                { value: "faerie-fire", text: "Faerie Fire" },
                { value: "shillelagh", text: "shillelagh" },
                { value: "speak-with-animals", text: "Speak With Animals" }
            ]
        },
        {
            name: "mac-fuirmidh-cittern",
            title: "Mac-Fuirmidh cittern",
            spells: [
                { value: "barkskin", text: "Barkskin" },
                { value: "cure-wounds", text: "Cure Wounds" },
                { value: "fog-cloud", text: "Fog Cloud" }
            ]
        },
        {
            name: "ollamh-harp",
            title: "Ollamh harp",
            spells: [
                { value: "confusion", text: "Confusion" },
                { value: "control-weather", text: "Control Weather" },
                { value: "fire-storm", text: "Fire Storm" }
            ]
        }
    ];

    static #allSpells = [
        { value: "fly", text: "Fly" },
        { value: "invisibility", text: "Invisibility" },
        { value: "levitate", text: "Levitate" },
        { value: "protection-from-evil-and-good", text: "Protection from Evil and Good" }
    ];

    static #getInstrument(character, inventoryIndex) {
        const item = character.equipment[inventoryIndex];
        const selectedInstruments = item.selections.find(s => s.name == "instrument")?.values ?? [];
        if (selectedInstruments.length > 0 && selectedInstruments[0].value) {
            return InstrumentOfTheBards.#instruments.find(i => i.name == selectedInstruments[0].value);
        }
        return null;
    }

    static #sort(array, sortField) {
        function sortByProperty(item1, item2) {
            if (item1[sortField] < item2[sortField]) {
                return -1;
            }
            if (item1[sortField] > item2[sortField]) {
                return 1;
            }
            return 0;
        }
        if (sortField) {
            array.sort(sortByProperty);
        }
        else {
            array.sort();
        }
        return array;
    }

}
