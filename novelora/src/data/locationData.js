import { Country, State, City } from "country-state-city";

// Location data comes from country-state-city; no country/state/city list is
// maintained in application code.
export const COUNTRY_OPTIONS = Country.getAllCountries().map(country => ({
    code: country.isoCode,
    name: country.name,
    dialCode: `+${country.phonecode}`
}));

export const getCountry = (countryCode) => Country.getCountryByCode(countryCode);

export const getStates = (countryCode) => State.getStatesOfCountry(countryCode) || [];

export const getCities = (countryCode, stateCode) => City.getCitiesOfState(countryCode, stateCode) || [];

export const getDialCode = (countryCode) => {
    const country = getCountry(countryCode);
    return country ? `+${country.phonecode}` : "";
};
