
export class MonkWayOfTheTempest {

    static get name() {
        return "monk-way-of-the-tempest";
    }

    static get title() {
        return "Way of the Tempest";
    }

    static get htmlPath() {
        return "lands-of-aedun/sub-classes/monk-way-of-the-tempest.html";
    }

    static get className() {
        return "monk";
    }

    static getSelections(character, classIndex) {
        return [];
    }

    static getSelectionOptions(character, classIndex, selectionName, sources) {
        return [];
    }

    static applyModifiers(character, classIndex, targetFilters) {

    }

    static applyFeatures(features, character, classIndex) {
        const tempFeatures = [];
        const level = Number(character.classes.find(c => c.value == "monk").level);
        
        if (level >= 3) {

            // Tempest technique
            const tempestTechniqueHtml = `
                <p>
                    Darts and blowguns count as monk’s weapons.  Also, whenever you hit a creature with one of the attacks granted by your Flurry of Blows, you can impose one of the following effects on the target:
                    <ul>
                        <li>It must succeed on a Dexterity saving throw or be disarmed.</li>
                        <li>It must succeed on a Wisdom saving throw or be distracted. The next attack roll against the target by an attacker other than you has advantage if the attack is made before your next turn.</li>
                        <li>It must succeed on a Strength saving throw or be grappled.</li>
                    </ul>
                </p>
            `;
            const tempestTechniqueAttack = character.getAttackInfo({ target: "dc", attackAbility: "wisdom", saveAbility: "dexterity, wisdom, or strength" });
            tempFeatures.push(character.getFeatureCard(
                `${MonkWayOfTheTempest.name}-ward`, "Tempest technique", tempestTechniqueHtml, MonkWayOfTheTempest.title, tempestTechniqueAttack));

            // Fist of Hamattan
            const fistOfHamattanHtml = `
                <p>
                    Whenever you hit with an unarmed strike, you may channel the power of the storm and spend 1 ki point to cause lightning to spring from your fingers inflicting an additional 1d8 lightning damage to the target.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${MonkWayOfTheTempest.name}-fist-of-hamattan`, "Fist of Hamattan", fistOfHamattanHtml));
        }

        if (level >= 6) {

            // Breath of the cloud dragon
            const breathOfTheCloudDragonHtml = `
                <p>
                    You have learned to stoke the inner fire of your life essence and breathe out a dense cloud of fog.  By spending 2 ki points, you can breathe out fog in a 20-foot radius sphere. The fog lasts for 1 minute or until dispersed by wind and the area is heavily obscured.  Creatures in the fog cloud are considered to have total cover from ranged attacks.  However, because the fog is imbued with your ki energy you can still sense the locations of creatures within the fog, and it does not impair your ability to target creatures.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${MonkWayOfTheTempest.name}-breath-of-the-cloud-dragon`, "Breath of the cloud dragon", breathOfTheCloudDragonHtml));

            // Wind gyre form
            const windGyreFormHtml = `
                <p>
                    When you take the attack action you can spend 2 ki points to make a melee attack against any number of creatures within reach.  Alternatively, you may make a ranged attack against any number of targets within 10 feet of a point you can see within range.  You must have ammunition for each target.
                </p>
            `;
            tempFeatures.push(character.getFeatureCard(
                `${MonkWayOfTheTempest.name}-wind-gyre-form`, "Wind gyre form", windGyreFormHtml));
        }

        // Hands of Samiel
        if (level >= 11) {
            const handsOfSamielHtml = `
                <p>
                    When you hit with any melee or ranged attack you may spend 1 ki point to add 1d8 lightning damage to the target.  By spending 4 ki, as an action you can cause a stroke of lightning to form from your outstretched fist in a line 100 feet long and 5 feet wide.  Each creature in the line must make a Dexterity saving throw.  A creature takes 8d6 lightning damage on a failed save, or half as much on success.  The lightning ignites flammable objects in the area that aren’t being worn or carried.
                </p>
            `;
            const handsOfSamielAttack = character.getAttackInfo({
                attackAbility: "wisdom",
                saveAbility: "dexterity",
                target: "dc",
                damageDice: "8d6",
                damageType: "lightning",
                range: "Line 100 feet long and 5 feet wide",
                notes: ["Half damage on save"]
            });
            tempFeatures.push(character.getFeatureCard(
                `${MonkWayOfTheTempest.name}-hands-of-samiel`, "Hands of Samiel", handsOfSamielHtml, MonkWayOfTheTempest.title, handsOfSamielAttack));
        }

        // Tempest strike
        if (level >= 17) {
            const tempestStrikeHtml = `
                <p>
                    You have learned to channel the elemental fury of the tempest.  By spending 6 ki points, you bring your hands together and gesture outward invoking the tempest strike.  First, a bolt of lightning arcs toward a target you can see within 150 feet and three bolts arc from the first target to three other targets within 30 feet of the first target.  Each targeted creature makes a Dexterity saving throw.  Each target takes 10d8 lightning damage on a failed save, or half as much damage on a successful one.  Secondly, a wave of thunderous force emanates out from you in a 15-foot cube.  Each creature in the area of effect makes a Constitution saving throw.  On a failed save, the creature takes 2d8 thunder damage and is pushed 10 feet away from you.  On a successful save, the creature takes half as much damage and isn’t pushed.  Any unsecured objects in the area of effect are pushed 10 feet.
                </p>
            `;
            const tempestStrikeAttack = character.getAttackInfo({
                attackAbility: "wisdom",
                saveAbility: "dexterity",
                target: "dc",
                damageDice: "10d8",
                damageType: "lightning",
                range: "150 feet",
                notes: ["Half damage on save"]
            });
            tempFeatures.push(character.getFeatureCard(
                `${MonkWayOfTheTempest.name}-tempest-strike`, "Tempest strike", tempestStrikeHtml, MonkWayOfTheTempest.title, tempestStrikeAttack));
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `subClass-${classIndex}`;
            feature.sourcePropertyValue = MonkWayOfTheTempest.name;
            feature.cardSource = MonkWayOfTheTempest.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {

    }

    static getSpellCastingInfo(character, allSpells, classSpellCastingInfo) {
        return classSpellCastingInfo;
    }
}
