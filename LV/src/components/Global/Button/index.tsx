interface iButtonInterface {
    type?: "submit" | "reset" | "button" | undefined;
    name?: string;
}

export const Button = (data: iButtonInterface) => {
    return (
        <>
            <button type={data.type}></button>
        </>
    );
};
