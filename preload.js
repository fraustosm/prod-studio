const { contextBridge } = require("electron");
const fs = require("fs");
const path = require("path");

const dataFolder = path.join(
    __dirname,
    "data"
);

if (!fs.existsSync(dataFolder)) {
    fs.mkdirSync(dataFolder);
}

contextBridge.exposeInMainWorld(
    "storage",
    {

        read(fileName) {

            try {

                const filePath =
                    path.join(
                        dataFolder,
                        fileName
                    );

                if (
                    !fs.existsSync(filePath)
                ) {
                    return [];
                }

                return JSON.parse(
                    fs.readFileSync(
                        filePath,
                        "utf8"
                    )
                );

            } catch (error) {

                console.error(error);

                return [];
            }
        },

        write(fileName, data) {

            try {

                const filePath =
                    path.join(
                        dataFolder,
                        fileName
                    );

                fs.writeFileSync(
                    filePath,
                    JSON.stringify(
                        data,
                        null,
                        2
                    )
                );

                return true;

            } catch (error) {

                console.error(error);

                return false;
            }
        }
    }
);