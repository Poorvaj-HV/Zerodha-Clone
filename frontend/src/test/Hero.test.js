import React from "react";
import { render, screen } from "@testing-library/react";
import '@testing-library/jest-dom/extend-expect';
import Hero from "../landing_page/home/Hero";

//Test suite for Hero component
describe('Hero Component', () => {
    test("renders heading", () => {
        render(<Hero />);
        const heading = screen.getByText("Invest in everything");
        expect(heading).toBeInTheDocument();
    });
});