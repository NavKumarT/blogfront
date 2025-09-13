    export const getFormattedDate = (dateString) => {
        if(!dateString) return new Date().toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" });
      const date = new Date(dateString);
      const options = {
        day: "numeric",
        month: "long",
        year: "numeric",
      };
      const formattedDate = new Intl.DateTimeFormat("en-US", options).format(
        date
      );
      return formattedDate;
    };