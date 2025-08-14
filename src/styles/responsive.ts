import { css } from 'styled-components';

// Breakpoints
export const breakpoints = {
  mobile: '576px',
  tablet: '768px',
  desktop: '1024px',
  wide: '1200px'
};

// Media queries
export const media = {
  mobile: (...args: any[]) => css`
    @media (max-width: ${breakpoints.mobile}) {
      ${css(...args)}
    }
  `,
  tablet: (...args: any[]) => css`
    @media (min-width: ${breakpoints.mobile}) and (max-width: ${breakpoints.tablet}) {
      ${css(...args)}
    }
  `,
  desktop: (...args: any[]) => css`
    @media (min-width: ${breakpoints.tablet}) and (max-width: ${breakpoints.desktop}) {
      ${css(...args)}
    }
  `,
  wide: (...args: any[]) => css`
    @media (min-width: ${breakpoints.desktop}) {
      ${css(...args)}
    }
  `,
  // Mobile first approach
  mobileUp: (...args: any[]) => css`
    @media (min-width: ${breakpoints.mobile}) {
      ${css(...args)}
    }
  `,
  tabletUp: (...args: any[]) => css`
    @media (min-width: ${breakpoints.tablet}) {
      ${css(...args)}
    }
  `,
  desktopUp: (...args: any[]) => css`
    @media (min-width: ${breakpoints.desktop}) {
      ${css(...args)}
    }
  `
};

// Grid system
export const grid = {
  container: css`
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
    
    ${media.tabletUp`
      padding: 0 2rem;
    `}
    
    ${media.desktopUp`
      padding: 0 3rem;
    `}
  `,
  
  row: css`
    display: flex;
    flex-wrap: wrap;
    margin: 0 -0.5rem;
  `,
  
  col: (size: number, total: number = 12) => css`
    flex: 0 0 ${(size / total) * 100}%;
    max-width: ${(size / total) * 100}%;
    padding: 0 0.5rem;
    
    ${media.mobile`
      flex: 0 0 100%;
      max-width: 100%;
    `}
  `,
  
  colMobile: (size: number, total: number = 12) => css`
    ${media.mobileUp`
      flex: 0 0 ${(size / total) * 100}%;
      max-width: ${(size / total) * 100}%;
    `}
  `,
  
  colTablet: (size: number, total: number = 12) => css`
    ${media.tabletUp`
      flex: 0 0 ${(size / total) * 100}%;
      max-width: ${(size / total) * 100}%;
    `}
  `,
  
  colDesktop: (size: number, total: number = 12) => css`
    ${media.desktopUp`
      flex: 0 0 ${(size / total) * 100}%;
      max-width: ${(size / total) * 100}%;
    `}
  `
};

// Flexbox utilities
export const flex = {
  center: css`
    display: flex;
    align-items: center;
    justify-content: center;
  `,
  
  between: css`
    display: flex;
    align-items: center;
    justify-content: space-between;
  `,
  
  around: css`
    display: flex;
    align-items: center;
    justify-content: space-around;
  `,
  
  start: css`
    display: flex;
    align-items: center;
    justify-content: flex-start;
  `,
  
  end: css`
    display: flex;
    align-items: center;
    justify-content: flex-end;
  `,
  
  column: css`
    display: flex;
    flex-direction: column;
  `,
  
  wrap: css`
    display: flex;
    flex-wrap: wrap;
  `
};

// Spacing utilities
export const spacing = {
  p: (size: string) => css`padding: ${size};`,
  pt: (size: string) => css`padding-top: ${size};`,
  pr: (size: string) => css`padding-right: ${size};`,
  pb: (size: string) => css`padding-bottom: ${size};`,
  pl: (size: string) => css`padding-left: ${size};`,
  px: (size: string) => css`
    padding-left: ${size};
    padding-right: ${size};
  `,
  py: (size: string) => css`
    padding-top: ${size};
    padding-bottom: ${size};
  `,
  
  m: (size: string) => css`margin: ${size};`,
  mt: (size: string) => css`margin-top: ${size};`,
  mr: (size: string) => css`margin-right: ${size};`,
  mb: (size: string) => css`margin-bottom: ${size};`,
  ml: (size: string) => css`margin-left: ${size};`,
  mx: (size: string) => css`
    margin-left: ${size};
    margin-right: ${size};
  `,
  my: (size: string) => css`
    margin-top: ${size};
    margin-bottom: ${size};
  `
};
