
import { Character, Sources, Utilities } from "../../../domain/references.js";
import { EditorViewModel } from "../../editor-view/editor-view.js";
import { SelectionModel } from "../../shared/selection/selection.js";

export function createModel() {
    return new DomainRaceModel();
}

class DomainRaceModel {

    #kitElement;
    static #character;

    async init(kitElement) {
        this.#kitElement = kitElement;
        DomainRaceModel.#character = Character.currentCharacter;
        const elementKey = this.#kitElement.getAttribute("kit-element-key");
        const characterUpdateSubscriber = {
            elementKey: elementKey,
            id: `${EditorViewModel.CharacterUpdateTopic}-${elementKey}`,
            object: this,
            callback: this.onCharacterUpdate.name
        };
        UIKit.messenger.subscribe(EditorViewModel.CharacterUpdateTopic, characterUpdateSubscriber);
    }

    async onCharacterUpdate(message) {
        const oldCharacter = DomainRaceModel.#character;
        const currentCharacter = Character.currentCharacter;
        const sourcesUpdated = !Utilities.areArraysEqual(oldCharacter.sources, currentCharacter.sources);
        const raceUpdated = (oldCharacter.race?.value != currentCharacter.race?.value);
        const raceFeatUpdated = (oldCharacter.raceFeat?.value != currentCharacter.raceFeat?.value);
        const subRaceUpdated = (oldCharacter.subRace?.value != currentCharacter.subRace?.value);
        DomainRaceModel.#character = currentCharacter;
        this.#raceSelections = null;
        this.#featSelections = null;
        this.#subRaces = null;
        this.#subRaceSelections = null;
        if (sourcesUpdated || raceUpdated) {
            await UIKit.renderer.renderElement(this.#kitElement.querySelector("#race-row"));
            await UIKit.renderer.renderElement(this.#kitElement.querySelector("#race-feat-row"));  
        }
        if (message.selection?.sourcePropertyName != "race") {
            await UIKit.renderer.renderElement(this.#kitElement.querySelector("#race-selections-row"));
        }
        if (raceFeatUpdated) {
            await UIKit.renderer.renderElement(this.#kitElement.querySelector("#race-feat-selections-row"));
        }
        if (sourcesUpdated || raceUpdated || subRaceUpdated) {
            await UIKit.renderer.renderElement(this.#kitElement.querySelector("#sub-race-row"));
        }
        if (message.selection?.sourcePropertyName != "subRace") {
            await UIKit.renderer.renderElement(this.#kitElement.querySelector("#sub-race-selections-row"));
        }
    }

    // ~~~ races
    getRaceSelectionModel() {
        const character = DomainRaceModel.#character;
        const currentSelection = character.race ?? { value: null, text: "Choose a race ..." };
        return {
            name: "race",
            title: "Race",
            maxSelections: 1,
            currentSelections: [currentSelection],
            getOptions: this.getRaces,
            getOptionDetail: this.getRaceHtml,
            updateSelection: this.updateRace
        };
    }

    getRaces() {
        const character = DomainRaceModel.#character;
        const races = Sources.getRaces(character.sources);
        let options = races.map(r =>
        ({
            value: r.name,
            text: r.title,
            noteText: `(${r.source.title})`,
            hasDetail: true,
            isSelected: (character.race?.value == r.name)
        }));
        if (options.length > 0) {
            options = Utilities.sort(options, "text");
            options.unshift({
                value: null,
                text: "Choose a race ...",
                hasDetail: false,
                isSelected: false
            });
        }
        else {
            options.push({
                value: null,
                text: "No races in selected sources",
                hasDetail: false,
                isSelected: false
            });
        }
        return options;
    }

    async getRaceHtml(selectionModelName, optionValue) {
        return await Sources.getRaceHtml(DomainRaceModel.#character.sources, optionValue);
    }

    async updateRace(selectionModelName, options) {
        const race = options[0];
        const character = Character.currentCharacter;
        if (character.race?.value == race.value) {
            return;
        }
        Sources.updateCharacterRace(character, race);
        const message = {
            character: character,
            section: "details-race"
        };
        await UIKit.messenger.publish(EditorViewModel.CharacterUpdateStartedTopic, message);
    }

    // ~~~ race selections
    hasRaceSelections() {
        return (this.#getRaceSelections().length > 0);
    }

    getRaceSelections() {
        return this.#getRaceSelections();
    }

    getRaceSelectionOptions(selectionModelName, sources) {
        const character = DomainRaceModel.#character;
        let options = [];
        if (character.race?.value) {
            const race = Sources.getRaces(character.sources).find(r => r.name == character.race?.value);
            if (race?.getSelectionOptions) {
                options = race.getSelectionOptions(character, selectionModelName, sources);
            }
        }
        return options;
    }

    getRaceOptionHtml = async (selectionModelName, optionValue, sources) => {
        const options = this.getRaceSelectionOptions(selectionModelName, sources);
        const option = options.find(o => o.value == optionValue);
        return option.html ?? "[no detail available]";
    }

    updateRaceSelection = async (selectionModelName, selectedOptions, hasDependentSelections) => {
        const character = Character.currentCharacter;
        const currentValues = character.selections.find(s => s.name == selectionModelName)?.values ?? [];
        if (Utilities.areArraysEqual(currentValues, selectedOptions, ["value"])) {
            return;
        }
        const selection = {
            name: selectionModelName,
            sourcePropertyName: "race",
            sourcePropertyValue: character.race.value,
            values: selectedOptions
        };
        Sources.updateCharacterSelection(character, selection);
        const message = {
            character: character,
            selection: selection,
            section: "details-race"
        };
        if (hasDependentSelections) {
            await UIKit.renderer.renderElement(this.#kitElement.querySelector("#race-selections-row"));
        }
        await UIKit.messenger.publish(EditorViewModel.CharacterUpdateStartedTopic, message);
    }

    // ~~~ race feat
    hasRaceFeat() {
        const character = DomainRaceModel.#character;
        if (character.race?.value) {
            const race = Sources.getRaces(character.sources).find(r => r.name == character.race.value);
            if (race?.hasFeat) {
                return true;
            }
        }
        return false;
    }

    getFeatSelectionModel() {
        const character = DomainRaceModel.#character;
        let currentSelection = { value: null, text: "Choose a feat ..." };
        let alertMessage = "";
        if (character.raceFeat?.value) {
            const feat = Sources.getFeats(character.sources).find(f => f.name == character.raceFeat.value);
            if (feat?.checkPrerequisites) {
                const features = Sources.getCharacterFeatures(character);
                const prereq = feat.checkPrerequisites(character, features).text;
                if (prereq) {
                    alertMessage = `<p>Character does not meet prerequisites:<br/>- ${prereq}</p>`;
                }
            }
            currentSelection = character.raceFeat;
        }
        return {
            name: "feat",
            title: "Feat",
            maxSelections: 1,
            currentSelections: [currentSelection],
            alertMessage: alertMessage,
            getOptions: this.getFeats,
            getOptionDetail: this.getFeatHtml,
            updateSelection: this.updateFeat
        };
    }

    getFeats = () => {
        const character = DomainRaceModel.#character;
        const feats = Sources.getFeats(character.sources);
        const features = Sources.getCharacterFeatures(character);
        for (const feat of feats) {
            if (feat.checkPrerequisites) {
                feat.prerequisites = feat.checkPrerequisites(character, features);
            }
        }
        const selectedFeats = [];
        if (character.raceFeat) {
            selectedFeats.push(character.raceFeat.value);
        }
        for (const cls of character.classes) {
            for (const levelBoon of cls.levelBoons) {
                if (levelBoon.feat?.value) {
                    selectedFeats.push(levelBoon.feat.value);
                }
            }
        }
        let options = feats.map(f => ({
            value: f.name ?? "",
            text: f.title ?? "",
            noteText: f.source.name ?? "",
            isSelected: (character.raceFeat?.value == f.name),
            hasDetail: true,
            isDisabled: (f.prerequisites?.prerequisitesMet == false),
            disabledReason: f.prerequisites?.text
        }));
        for (const option of options) {
            const feat = feats.find(f => f.name == option.value);
            if (!option.isSelected && !option.isDisabled && !feat.canBeTakenMultipleTimes) {
                option.isDisabled = selectedFeats.includes(option.value);
                option.disabledReason = selectedFeats.includes(option.value) ? "Feat already selected" : null;
            }
        }
        if (options.length > 0) {
            options = Utilities.sort(options, "text");
            options.unshift({
                value: null,
                text: "Choose a feat ...",
                hasDetail: false,
                isSelected: false
            });
        }
        else {
            options.push({
                value: null,
                text: "No feats in selected sources",
                hasDetail: false,
                isSelected: false
            });
        }
        return options;
    }

    async getFeatHtml(selectionModelName, optionValue) {
        return await Sources.getFeatHtml(DomainRaceModel.#character.sources, optionValue);
    }

    updateFeat = async (selectionModelName, options) => {
        const feat = options[0];
        const character = Character.currentCharacter;
        if (character.raceFeat?.value == feat.value) {
            return;
        }
        Sources.updateCharacterRaceFeat(character, feat);
        const message = {
            character: character,
            section: "details-race"
        };
        await UIKit.messenger.publish(EditorViewModel.CharacterUpdateStartedTopic, message);
    }

    hasFeatSelections() {
        return (this.#getFeatSelections().length > 0);
    }

    getFeatSelections() {
        return this.#getFeatSelections();
    }

    getFeatSelectionOptions = (selectionModelName, sources) => {
        let options = [];
        const character = DomainRaceModel.#character;
        if (character.race?.value && character.raceFeat?.value) {
            const feat = Sources.getFeats(character.sources).find(f => f.name == character.raceFeat.value);
            if (feat?.getSelectionOptions) {
                options = feat.getSelectionOptions(
                    character, `race-${character.race.value}-feat`, selectionModelName, sources);
            }
        }
        return options;
    }

    getFeatOptionHtml = async (selectionModelName, optionValue, sources) => {
        const options = this.getFeatSelectionOptions(selectionModelName, sources);
        const option = options.find(o => o.value == optionValue);
        return option.html ?? "[no detail available]";
    }

    updateFeatSelection = async (selectionModelName, selectedOptions, hasDependentSelections) => {
        const character = Character.currentCharacter;
        const currentValues = character.selections.find(s => s.name == selectionModelName)?.values ?? [];
        if (Utilities.areArraysEqual(currentValues, selectedOptions, ["value"])) {
            return;
        }
        const selection = {
            name: selectionModelName,
            sourcePropertyName: `race-${character.race.value}-feat`,
            values: selectedOptions
        };
        Sources.updateCharacterSelection(character, selection);
        const message = {
            character: character,
            selection: selection,
            section: "details-race"
        };
        if (hasDependentSelections) {
            await UIKit.renderer.renderElement(this.#kitElement.querySelector("#race-feat-selections-row"));
        }
        await UIKit.messenger.publish(EditorViewModel.CharacterUpdateStartedTopic, message);
    }

    // ~~~ sub races
    hasSubRaces() {
        return (this.#getSubRaces().length > 0);
    }

    getSubRaceSelectionModel() {
        const character = DomainRaceModel.#character;
        const text = this.#subRaceOptional ? "Choose a sub race (optional) ..." : "Choose a sub race ...";
        const currentSelection = character.subRace ?? { value: null, text: text };
        return {
            name: "subRace",
            title: "Sub race",
            maxSelections: 1,
            currentSelections: [currentSelection],
            getOptions: this.getSubRaces,
            getOptionDetail: this.getSubRaceHtml,
            updateSelection: this.updateSubRace
        };
    }

    getSubRaces = () => {
        const character = DomainRaceModel.#character;
        const subRaces = Sources.getSubRaces(character.sources, character.race?.value);
        let options = subRaces.map(sr =>
        ({
            value: sr.name,
            text: sr.title,
            noteText: `(${sr.source.title})`,
            hasDetail: true,
            isSelected: (character.subRace?.value == sr.name)
        }));
        const text = this.#subRaceOptional ? "Choose a sub race (optional) ..." : "Choose a sub race ...";
        if (options.length > 0) {
            options = Utilities.sort(options, "text");
            options.unshift({
                value: null,
                text: text,
                hasDetail: false,
                isSelected: false
            });
        }
        else {
            options.push({
                value: null,
                text: "No sub races in selected sources",
                hasDetail: false,
                isSelected: false
            });
        }
        return options;
    }

    async getSubRaceHtml(selectionModelName, optionValue) {
        const character = DomainRaceModel.#character;
        return await Sources.getSubRaceHtml(character.sources, character.race.value, optionValue);
    }

    async updateSubRace(selectionModelName, options) {
        const subRace = options[0];
        const character = Character.currentCharacter;
        if (character.subRace?.value == subRace?.value) {
            return;
        }
        Sources.updateCharacterSubRace(character, subRace);
        const message = {
            character: character,
            section: "details-race"
        };
        await UIKit.messenger.publish(EditorViewModel.CharacterUpdateStartedTopic, message);
    }

    // ~~~ sub race options
    hasSubRaceSelections() {
        return (this.#getSubRaceSelections().length > 0);
    }

    getSubRaceSelections() {
        return this.#getSubRaceSelections();
    }

    getSubRaceSelectionOptions(selectionModelName, sources) {
        const character = DomainRaceModel.#character;
        let options = [];
        if (character.race?.value && character.subRace?.value) {
            const subRace = Sources
                .getSubRaces(character.sources, character.race.value)
                .find(sr => sr.name == character.subRace?.value);
            if (subRace?.getSelectionOptions) {
                options = subRace.getSelectionOptions(character, selectionModelName, sources);
            }
        }
        return options;
    }

    getSubRaceOptionHtml = async (selectionModelName, optionValue, sources) => {
        const options = this.getSubRaceSelectionOptions(selectionModelName, sources);
        const option = options.find(o => o.value == optionValue);
        return option.html ?? "[no detail available]";
    }

    updateSubRaceSelection = async (selectionModelName, selectedOptions, hasDependentSelections) => {
        const character = Character.currentCharacter;
        const currentValues = character.selections.find(s => s.name == selectionModelName)?.values ?? [];
        if (Utilities.areArraysEqual(currentValues, selectedOptions, ["value"])) {
            return;
        }
        const selection = {
            name: selectionModelName,
            sourcePropertyName: "subRace",
            sourcePropertyValue: character.subRace.value,
            values: selectedOptions
        };
        Sources.updateCharacterSelection(character, selection);
        const message = {
            character: character,
            selection: selection,
            section: "details-race"
        };
        if (hasDependentSelections) {
            await UIKit.renderer.renderElement(this.#kitElement.querySelector("#sub-race-selections-row"));
        }
        await UIKit.messenger.publish(EditorViewModel.CharacterUpdateStartedTopic, message);
    }

    #raceSelections;
    #getRaceSelections() {
        if (!this.#raceSelections) {
            const character = DomainRaceModel.#character;
            let raceSelections = [];
            if (character.race?.value) {
                const race = Sources.getRaces(character.sources).find(r => r.name == character.race?.value);
                if (race?.getSelections) {
                    raceSelections = race.getSelections(character);
                    for (const raceSelection of raceSelections) {
                        raceSelection.getOptions = this.getRaceSelectionOptions;
                        raceSelection.getOptionDetail = this.getRaceOptionHtml;
                        raceSelection.updateSelection = this.updateRaceSelection;
                    }
                }
            }
            this.#raceSelections = raceSelections;
        }
        return this.#raceSelections;
    }

    #featSelections;
    #getFeatSelections() {
        if (!this.#featSelections) {
            const character = DomainRaceModel.#character;
            let featSelections = [];
            if (character.race?.value && character.raceFeat?.value) {
                const feat = Sources.getFeats(character.sources).find(f => f.name == character.raceFeat.value);
                if (feat.getSelections) {
                    featSelections = feat.getSelections(character, `race-${character.race.value}-feat`);
                    for (const featSelection of featSelections) {
                        featSelection.getOptions = this.getFeatSelectionOptions;
                        featSelection.getOptionDetail = this.getFeatOptionHtml;
                        featSelection.updateSelection = this.updateFeatSelection;
                    }
                }
            }
            this.#featSelections = featSelections;
        }
        return this.#featSelections;
    }

    #subRaceOptional;
    #subRaces;
    #getSubRaces() {
        if (!this.#subRaces) {
            const character = DomainRaceModel.#character;
            if (!character.race?.value) {
                return [];
            }
            this.#subRaces = Sources.getSubRaces(character.sources, character.race?.value);
            const raceSource = Sources.getRaces(character.sources).find(r => r.name == character.race.value).source;
            // sub-races available, but none from race's source
            this.#subRaceOptional = !this.#subRaces.some(sr => sr.source.name == raceSource.name);
        }
        return this.#subRaces;
    }

    #subRaceSelections;
    #getSubRaceSelections() {
        if (!this.#subRaceSelections) {
            const character = DomainRaceModel.#character;
            let subRaceSelections = [];
            if (character.race?.value && character.subRace?.value) {
                const subRace = Sources
                    .getSubRaces(character.sources, character.race?.value)
                    .find(sr => sr.name == character.subRace?.value);
                if (subRace?.getSelections) {
                    subRaceSelections = subRace.getSelections(character);
                    for (const subRaceSelection of subRaceSelections) {
                        subRaceSelection.getOptions = this.getSubRaceSelectionOptions;
                        subRaceSelection.getOptionDetail = this.getSubRaceOptionHtml;
                        subRaceSelection.updateSelection = this.updateSubRaceSelection;
                    }
                }
            }
            this.#subRaceSelections = subRaceSelections;
        }
        return this.#subRaceSelections;
    }

}
