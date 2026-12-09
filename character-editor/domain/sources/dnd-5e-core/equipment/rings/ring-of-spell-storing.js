
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class RingOfSpellStoring {

    static get name() { return "ring-of-spell-storing"; }
    static get title() { return "Ring of Spell Storing"; }
    static get category() { return "rings"; }
    static get canBeEquipped() { return true; }
    static get html() { return DnD5ESource.getEquipmentHtml(RingOfSpellStoring, RingOfSpellStoring.#content); }
    static get properties() { return [{ name: "attunement" }]; }
    static get displayProperties() { return ["Rare", "Requires attunement"]; }

    static getSelections(character, inventoryIndex) {
        const selections = [];
        const item = character.equipment[inventoryIndex];
        selections.push(character.getSelection(item.selections, "spells", "Spells", 5, [{ name: "spells" }]));
        return selections;     
    }

    static getSelectionOptions(character, inventoryIndex, selectionName, sources) {
        let options = [];
        const item = character.equipment[inventoryIndex];
        if (selectionName == "spells") {
            let spells = [...sources.find(s => s.name == "spells").options];
            spells = spells.filter(s => Number(s.level) > 0 && Number(s.level) <= 5);
            const selectedValues = item.selections.find(s => s.name == selectionName)?.values ?? [];
            for (const selectedValue of selectedValues) {
                if (selectedValue.value) {
                    const parts = selectedValue.value.split("xxxxx");
                    selectedValue.value = parts[0];
                } 
            }
            options = character.getSelectionOptions(spells, selectedValues, [], "Spells (choose 5) ...");
            for (const option of options) {
                if (option.value) {
                    const spell = spells.find(s => s.name == option.value);
                    option.value = `${option.value}xxxxx${spell.level}`;
                    let spellLevelLabel = `Level ${spell.level}`;
                    if (spell.level == 0) {
                        spellLevelLabel = "Cantrip";
                    }
                    option.noteText = `${spellLevelLabel} (${spell.source.title})`;
                    option.sortField = `level-${spell.level}-${spell.title}`;
                    option.hasDetail = true;
                    option.html = spell.html;
                }
            }
            options = RingOfSpellStoring.#sortOptions(options, "sortField");
            for (let i = 5; i >= 1; i--) {
                options.splice(1, 0, { value: `empty-slot-${i}:0`, text: `Empty slot #${i}` });
            }
            options[0].noteText = "(Up to 5 spell levels max.)";
        }
        return options;
    }

    static equip(character, inventoryIndex, allEquipment) {
        const item = character.equipment[inventoryIndex];
        item.properties = RingOfSpellStoring.properties;
        item.isEquipped = true;
    }

    static applyModifiers(character, inventoryIndex, targetFilters) {

    }

    static applyFeatures(features, character, inventoryIndex) {
        const tempFeatures = [];
        const isEquipped = character.equipment[inventoryIndex].isEquipped;
        if (isEquipped) {
            tempFeatures.push(character.getFeatureCard(RingOfSpellStoring.name, RingOfSpellStoring.title, RingOfSpellStoring.#content));
        }
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `equipment-${inventoryIndex}`;
            feature.sourcePropertyValue = RingOfSpellStoring.name;
            features.push(feature);
        }
    }

    static applySpells(spells, character, inventoryIndex) {
        const item = character.equipment[inventoryIndex];
        if (item.isEquipped) {
            const selectedSpells = item.selections.find(s => s.name == "spells")?.values ?? [];
            let spellLevels = 0;
            for (const spell of selectedSpells) {
                if (spell.value) {
                    const parts = spell.value.split("xxxxx");
                    const name = parts[0];
                    const level = Number(parts[1]);
                    if (spellLevels + level <= 5) {
                        spellLevels += level;
                        spells.push(name);
                    }
                }
            }
        }
    }

    static #content = `
        <p>
            This ring stores spells cast into it, holding them until the attuned wearer uses them. The ring can store up to 5 levels worth of spells at a time. When found, it contains 1d6-1 levels of stored spells chosen by the DM.
        </p>
        <p>
            Any creature can cast a spell of 1st through 5th level into the ring by touching the ring as the spell is cast. The spell has no effect, other than to be stored in the ring. If the ring can't hold the spell, the spell is expended without effect. The level of the slot used to cast the spell determines how much space it uses.
        </p>
        <p>
            While wearing this ring, you can cast any spell stored in it. The spell uses the slot level, spell save DC, spell attack bonus, and spellcasting ability of the original caster, but is otherwise treated as if you cast the spell. The spell cast from the ring is no longer stored in it, freeing up space.
        </p>
    `;

    static #sortOptions(array, sortField) {
        function sortByProperty(item1, item2) {
            if (item1[sortField] < item2[sortField]) {
                return -1;
            }
            if (item1[sortField] > item2[sortField]) {
                return 1;
            }
            return 0;
        }
        array.sort(sortByProperty);
        return array;
    }

}
