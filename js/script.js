document.addEventListener("DOMContentLoaded", function () {

    const sections = document.querySelectorAll(".section");

    const template = document.getElementById("item-template");


    /*
     * Add a click event to each restaurant section
     */
    sections.forEach(function (section) {

        section.addEventListener("click", function () {

            const jsonFile = section.getAttribute("data-json");

            const title = section.getAttribute("data-title");

            loadItems(jsonFile, section, title);

        });

    });


    /*
     * Load JSON data from the server
     */
    function loadItems(jsonFile, section, title) {

        fetch(jsonFile)

            .then(function (response) {

                if (!response.ok) {

                    throw new Error(
                        "Could not load " + jsonFile
                    );

                }

                return response.json();

            })

            .then(function (data) {

                displayItems(data, section, title);

            })

            .catch(function (error) {

                console.error(error);

                const itemsContainer =
                    section.querySelector(".items");

                itemsContainer.innerHTML =
                    "<p>Unable to load menu data.</p>";

            });

    }


    /*
     * Display JSON items using the HTML template
     */
    function displayItems(data, section, title) {

        const itemsContainer =
            section.querySelector(".items");


        /*
         * Clear old items
         */
        itemsContainer.innerHTML = "";


        /*
         * Create an item from the template
         * for every object in the JSON array
         */
        data.forEach(function (item) {

            const itemElement =
                template.content.cloneNode(true);


            const itemName =
                itemElement.querySelector(".item-name");

            const itemDescription =
                itemElement.querySelector(".item-description");


            itemName.textContent = item.name;

            itemDescription.textContent =
                item.description;


            itemsContainer.appendChild(itemElement);

        });


        /*
         * Show only the selected section
         */
        showOnlySelectedSection(section, title);

    }


    /*
     * Hide the other sections and show
     * the selected restaurant section
     */
    function showOnlySelectedSection(selectedSection, title) {

        sections.forEach(function (section) {

            if (section === selectedSection) {

                section.classList.add("selected");

                section.classList.remove("hidden");

            }

            else {

                section.classList.add("hidden");

                section.classList.remove("selected");

            }

        });


        /*
         * Change the main page heading
         */
        document.querySelector("h1").textContent = title;

    }

});