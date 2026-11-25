

%% MAIN SYSTEM DEISGN SCRIPT FOR ME 314 SOLO DESIGN PROJECT -- SPRING 2025 %%

% CODE AUTHOR: KYLER BOCK
%Units are in psi, inches unless noted otherwise

clc; clear; close all;



%Material Definitions

%Referenced from Shigley table A-20 and STEEL ALLOS.xls on Canvas
%Properties in order of 
        %Sy
        %Su
        %G
        %Hb
        %Kf
%Use of material.m for material class

Steel_HR_1045 = Material(82*10^3, 92.5*10^3, 11.5*10^6,116,0); %Bar, Axle
Steel_CD_1050 = Material(84*10^3,100*10^3, 11.5*10^6,197,0);% test option 
Cast_3300T6 = Material(0,42*10^3, 0, 0,0); %Bearing Support
%Steel_QT425C_Machined_4140 =Material(160000,180000,11.5*10^6,0,0);
Steel_QT205C_Machined_4140 =Material(212000,236000,11.5*10^6,0,0);

% Geometry and Variables

%Torsion Bar 

   %All Dim in inches, degrees, and lbf unless noted
   
    
    picked_diameter_o = 1.25; %shaft
    picked_diameter_i = 0.55; %shaft
    
    %Axle
    picked_diameter_axle = 0.5;


    %Bearing SS-4048-8 

    bearing_inner_diameter = 1.254;%Needs to math OD bar
    bearing_outer_diameter = 1.504; % Needs to match Dlug

    %Bearing Support
    Rl = 0.8;  % in
    Dl = bearing_outer_diameter;  % in
    Wl = 2*Rl;  % in
    
  
   






    
    
   
%% Coupling Reactions
function couple_results = coupling_Analysis(Force_applied, T_max, picked_diameter_o)
   % Inputs:
   % Force_applied -max force form axle torsion loading
   % T_max - Max Torsion the bar experiences
   % picked_diameter_o  - Outer diameter of the torsion bar (in)

  Fby = (151 / 130) * -Force_applied;
  Fcouple = (21 / 130) * Force_applied;
   display(Fcouple)
   display(Fby)
  % Bolt Grade from table 8-9
    bolt_grade = 1 ; % Change to 8 for Grade 8 bolts
    
    if bolt_grade == 5
        Sy_bolt_couple = 92000; % psi, Yield Strength for Grade 5
        S_proof_couple = 85000; % psi, Proof Strength for Grade 5
    elseif bolt_grade == 8.2
        Sy_bolt_couple = 150000; % psi, Yield Strength for Grade 8
        S_proof_couple = 120000; % psi, Proof Strength for Grade 8
    elseif bolt_grade ==1
        Sy_bolt_couple =60000;
        S_proof_couple = 33000;
    else
        error('Invalid bolt grade choose 1,5,8');
    end

 % to do use torque and force and canvas eq to get the stuff here for
 % for SAE grade 4 bolt 
  d_bolt_couple=0.25;
  N=3;%chosen number of bolts

  F_shear = (S_proof_couple/2)*(pi/4)*(d_bolt_couple^2);
display(F_shear)
  F_circle = T_max/(1.25+(picked_diameter_o/2));
  display(F_circle)
  Design_factor=(F_shear*N)/F_circle;

display(Design_factor)
  Force_bolty = Fcouple/N; % 6 is num bolt
  display(Force_bolty)
  FOS_Force_Couple_bolts = F_shear/(Force_bolty*N);

  couple_results = struct(...
      'FOS_Torsion_bolts',Design_factor,...
      'FOS_Force_bolts',FOS_Force_Couple_bolts,...
      'Reaction_Force_couple',Fcouple,...
      'FBY',Fby);

end

%% Torsion Bar Analysis

function torsion_bar_results = torsionBarAnalysis(material, diameter_o, diameter_i, fmax, fmin)
    % Inputs:
    % material    - Material object with properties Sy, Su, G
    % diameter_o  - Outer diameter of the torsion bar (in)
    % diameter_i  - Inner diameter of the torsion bar (in)
    % fmax and fmin - Min and max force experienced from torsion loading (lbf)

    % Torque on Bar 
    L= 145;
    Lever = 15; %in
    deg_nom = 45;
    deg_min= 47;
    deg_max= 51;
    theta_min = deg2rad(deg_min-deg_nom); % rad
    theta_max = deg2rad(deg_max-deg_nom); % rad
    J_tbar = (pi / 32) * (diameter_o^4 - diameter_i^4);
    T1 = (theta_max * material.G * J_tbar) / L;  % corresponds to maximum deflection

    T2 = (theta_min * material.G * J_tbar) / L;  % corresponds to minimum deflection

    
    % Compute shear stresses at the outer surface:
    shear_test = (16*T1*diameter_o)/(pi*(diameter_o^4-diameter_i^4));
    shear_1 = (T1 * diameter_o) / (2 * J_tbar);
    shear_2 = (T2 * diameter_o) / (2 * J_tbar);
    
    % Use the maximum shear stress for static FOS:
    tau_static = max(abs([shear_1, shear_2]));
    tau_min = min(abs([shear_1,shear_2]));
    FOS_torsionbar = material.Sy / tau_static;
    Tmax = max(abs([T1, T2]));
    % Print 
    fprintf('Torsion Bar Analysis:\n');
    fprintf('Torque Transmitted:%.2f in-lbf\n', Tmax);
    fprintf('Shear stresses in Torsion Bar: %.2f psi and %.2f psi\n', shear_1, shear_2);
    fprintf('Static FOS: %.2f\n', FOS_torsionbar);
    fprintf('Shear Test and Shear 1: %.2f\n', shear_test, shear_1);
    
    %SN Curve at critical location
    
  
    Sut = material.Su;
    display(Sut)
    Sutkpsi = Sut/1000;
    fprintf('Sutkpsi = %.2f\n',Sutkpsi);
    K_a = 2*(Sutkpsi)^-0.217; %data table 6-2 shigleys
    display(K_a)
    K_b = 0.879*((diameter_o)^-0.107);%6-19
    display(K_b)
    K_c = 0.59; % torsion 6-25
    K_d = 1; %
    K_e = 1-0.08*(3.091); %from shigly table 6-4
    display(K_e)
    K_misc = 1;
    
    
    f =  1.06 - 2.8e-3*Sutkpsi + 6.9e-6*Sutkpsi^2; %from eq 6.11 in shigley
    display(f)

    SePrime = 0.5*Sut;
    display(SePrime)
    Se = K_a*K_b*K_c*K_d*K_e*K_misc*SePrime;
    display(Se)
    fSut = f*Sut;

    % Von Mieses

    Tv1 = (theta_max * material.G * J_tbar) / 129;  % corresponds to maximum deflection

    Tv2 = (theta_min * material.G * J_tbar) / 129;  % corresponds to minimum deflection
    Ta = abs(Tv2-Tv1)/2;
    Tm = abs(Tv2+Tv1)/2;
    M1 = fmax*Lever;
    M2 = fmin*Lever;
    Ma = abs(M1-M2)/2;
    Mm = abs(M1+M2)/2;
   
    
    sigma_a =  (32 * Ma) / (pi * (diameter_o^4 - diameter_i^4) / diameter_o);
    sigma_m =  (32 * Mm) / (pi * (diameter_o^4 - diameter_i^4) / diameter_o);
    tau_a   =  (16 * Ta) / (pi * (diameter_o^4 - diameter_i^4) / diameter_o);
    tau_m   =  (16 * Tm) / (pi * (diameter_o^4 - diameter_i^4) / diameter_o);
  
    sigma_a_eq = sqrt(sigma_a^2 + 3*tau_a^2);
    sigma_m_eq = sqrt(sigma_m^2 + 3*tau_m^2);
disp(['Tv1 (Max torque from max deflection): ', num2str(Tv1), ' in-lbf']);
disp(['Tv2 (Min torque from min deflection): ', num2str(Tv2), ' in-lbf']);
disp(['Ta (Alternating torque): ', num2str(Ta), ' in-lbf']);
disp(['Tm (Mean torque): ', num2str(Tm), ' in-lbf']);
disp(['M1 (Max bending moment): ', num2str(M1), ' in-lbf']);
disp(['M2 (Min bending moment): ', num2str(M2), ' in-lbf']);
disp(['Ma (Alternating moment): ', num2str(Ma), ' in-lbf']);
disp(['Mm (Mean moment): ', num2str(Mm), ' in-lbf']);
disp(['sigma_a (Alternating bending stress): ', num2str(sigma_a), ' psi']);
disp(['sigma_m (Mean bending stress): ', num2str(sigma_m), ' psi']);
disp(['tau_a (Alternating torsional stress): ', num2str(tau_a), ' psi']);
disp(['tau_m (Mean torsional stress): ', num2str(tau_m), ' psi']);
    
    fatigue_FOS2 = ((sigma_a_eq / Se) + (sigma_m_eq / Sut))^-1;
    display(fatigue_FOS2)

r = 0.0625;                % Notch root radius [in], example value

% Torsional notch sensitivity (Shear)
sqrt_a_torsion = 0.190 - 2.51e-3 * Sutkpsi + 1.35e-5 * Sutkpsi^2 - 2.67e-8 * Sutkpsi^3;
q_shear = 1 / (1 + sqrt_a_torsion / sqrt(r));

% Stress concentration factor in torsion
Kttor = 1.47;    % Given
Kfs = 1 + q_shear * (Kttor - 1);  % Fatigue stress concentration factor in torsion

% Equivalent alternating and mean stresses (no bending)
term_a_torsion = Kfs * tau_a;
term_m_torsion = Kfs * tau_m;

sigma_a_eqs = sqrt(3 * (term_a_torsion)^2);   % Von Mises: sqrt(3*tau^2)
sigma_m_eqs = sqrt(3 * (term_m_torsion)^2);

% Fatigue factor of safety (Modified Goodman for shear loading)
fatigue_FOS = 1 / ((sigma_a_eqs / Se) + (sigma_m_eqs / Sut));

% Display results
disp(['Fatigue safety factor (torsion only): ', num2str(fatigue_FOS)])

    % ----- Actual stress from torque -----
    tau_a_actual = tau_a;  % psi
    display(tau_a_actual)

    % ----- Required life point (10^6 cycles) -----
    N_required = 1e6;
    a = (fSut^2)/Se;
    b= -1/3*(log10(fSut/Se));
    Sigma_a_required = a * N_required^b;
    N_actual = (tau_a_actual / a)^(1 / b);  % predicted life
    display(a)
    display(b)
    display(Sigma_a_required)
    display(N_actual)
    
    % 1. Static region: 10^0 to 10^3
    N1 = [1, 1e3];
    S1 = [Sut, fSut];

    % 2. Basquin region: 10^3 to 10^6
    N2 = logspace(3, 6, 100);
    S2 = a * N2.^b;

    % 3. Endurance region: 10^6 to 10^7
    N3 = [1e6, 1e8];
    S3 = [Se, Se];

    figure;
    loglog(N1, S1, 'r-', 'LineWidth', 2); hold on;
    loglog(N2, S2, 'b-', 'LineWidth', 2);
    loglog(N3, S3, 'g-', 'LineWidth', 2);
    loglog(N_required, tau_a_actual, 'ko', 'MarkerSize', 8, 'MarkerFaceColor', 'k');
    text(N_required * 1.2, tau_a_actual*1.15, ...
     sprintf('Design Stress: %.0f psi', tau_a_actual), ...
     'FontSize', 7, 'Color', 'k');
    text(N_required * 0.15, tau_a_actual*4, ...
     sprintf('Predicted life: %.0f Cycles', N_actual), ...
     'FontSize', 7, 'Color', 'k');
    ylim([1e3, 3*fSut]);
    yline(Se, 'k--', 'LineWidth', 1.5, 'Label', 'Se', 'LabelHorizontalAlignment', 'left');
    text(1.1, fSut * 0.95, 'fSut', 'FontSize', 10, 'Color', 'k', 'VerticalAlignment', 'top');
    yline(fSut, 'k--', 'LineWidth', 1.5);
    xlabel('Cycles to Failure, N');
    ylabel('Fatigue Strength [psi]');
    title('Torsion Bar at Spline Fatigue Life (S-N Curve)');
    legend('Static Strength Region', 'Basquin Region', 'Endurance Limit', 'Design Stress @ 10^6', 'Location', 'Northeast');
    grid on;

    torsion_bar_results = struct( ...
    'JTbar', J_tbar, ...
    'Tmax', Tmax, ...
    'T1', T1, ...
    'T2', T2, ...
    'shear_1', shear_1, ...
    'shear_2', shear_2, ...
    'tau_static', tau_static, ...
    'tau_min', tau_min, ...
    'Tau_a', tau_a, ...
    'Tau_m', tau_m, ...
    'sigma_a_eq', sigma_a_eq, ...
    'sigma_m_eq', sigma_m_eq, ...
    'fatigue_FOS', fatigue_FOS, ...
    'tau_a_actual', tau_a_actual, ...
    'N_actual', N_actual, ...
    'Se', Se, ...
    'Sigma_a_required', Sigma_a_required, ...
    'FOS_torsionbar', FOS_torsionbar ...
    );
end

%% Spline Analysis


function spline_results = splineAnalysis(T, material, picked_diameter_o)
    % Inputs:
    % material - Material object
    % T -  Torsion the bar experiences (lbf-in)
    % picked_diameter_o  - Outer diameter of the torsion bar (in)

    % Values for spline currently from ANSI .xls No. 19
    %J_spline = (pi / 32) * (do_spline^4 - di_spline^4);
    %r_spline = do_spline / 2;
    do_spline = picked_diameter_o; % Outer diameter of spline (in) should match the OD tbar
    di_spline = 1.106; %Shaft, from ANSI B92 8-16 SPLINE PITCH No. 14
    
    Dre=0.942;
    Dh=0.55; % From slides picture matches inner diameter shaft
    % Estimate face width, with a spline misalign of 0.001 Km = 1 from me
    % 314 ppt
    DFe = 1.011; %from ansispline pich xls Dfe
    D = 1.125;
    h_spline = (do_spline-di_spline)/2;
    Lf = 0.4;% From me 314 spline ppt with 1 million uni torque cycles
    ka=2.4;% From ME 314 Spline shafts ppt
    km=1; %misalignment table
    
    Sa_s = 0.4  * material.Sy*(Lf/ka);  % Allowable shear stress
    Sa_c = 0.45 * material.Sy*(Lf/ka);  % Allowable compressive stress

    % Compute Factor of Safety for Spline Shaft, use external spline
    % geometry
    tau_spline_shaft = (16 * T * Dre)/(pi * (Dre^4 - Dh^4));
    FOS_spline_shaft = Sa_s / tau_spline_shaft;
    

    % Initialize variables
     
    
    %Use internal spline geoetry here. 
    n = 9;
    te = D / (2 * n);  % Chordal thickness approximation
       
        

     % Shear and compression stress calculations
     

     % Factor of Safety Calculations
     tau_tooth_shear =(4 * T * km) / (D * n * DFe * te);
     tau_tooth_comp = (2 * T * km) / (D * n * DFe * h_spline);
     FOS_shear = Sa_s / tau_tooth_shear;
     FOS_comp  = Sa_c / tau_tooth_comp;
        display(Sa_s)
        display(Sa_c)
       display(tau_spline_shaft)
       display(tau_tooth_comp)
       display(tau_tooth_shear)
     fprintf('\nSelected Teeth: %d\n', n);
     fprintf('FOS (shaft) = %.2f | FOS (tooth shear) = %.2f | FOS (tooth comp) = %.2f\n', ...
     FOS_spline_shaft, FOS_shear, FOS_comp);
    
  
   


    % Output results in a struct
    spline_results = struct(...
        'FOS_Spline_Shaft', FOS_spline_shaft,...
        'FOS_tooth_shear', FOS_shear, ...
        'FOS_tooth_comp', FOS_comp);
end
 
%% Axle Analysis

function axle_results = axleAnalysis(picked_diameter_axle, diameter_o, diameter_i, material)
    % Inputs:
    % material - Material object
    % T -  Torsion the bar experiences (lbf-in)
    % diameter_o  - Outer diameter of the torsion bar (in)
    % diameter_i  - Inner diameter of the torsion bar (in)
    % picked_axle  - Outer diameter of the axle bar (in)
    L= 145;
    LeverArm = 15; 
    AxleArm = 12;
    deg_min= 47;
    deg_max= 51;
    deg_nom = 45;
    theta_min = deg2rad(deg_min-deg_nom); % rad
    theta_max = deg2rad(deg_max-deg_nom); % rad

    J_tbar = (pi / 32) * (diameter_o^4 - diameter_i^4);
    T1 = (theta_max * material.G * J_tbar) / L;  % corresponds to maximum deflection

    T2 = (theta_min * material.G * J_tbar) / L;  % corresponds to minimum deflection

    hMax = LeverArm*cosd(deg_min); % Note this is "farther down"
    display(hMax)
   
    hMin = LeverArm*cosd(deg_max);  %so in turn the lower angle means farther from origin
    display(hMin)
    vertical_sus_travel = abs(hMax-hMin); %might need to use hnom instead, units are in
    display(vertical_sus_travel)

    %Force Being Applied onto the axle

    F_1=T1/hMax; 
    
    F_2=T2/hMin;
    
    Force_applied = max(F_1, F_2);
    fmin = min(F_1,F_2);

    

    w0_calc = Force_applied / 16; % lbf/in ( distributed load intensity)
    I_axle = (pi * picked_diameter_axle^4) / 64;
    display(I_axle)
    axle_shear = (Force_applied*((pi/2)*(picked_diameter_axle/2)^2))/(I_axle*picked_diameter_axle);
    display(axle_shear)
    axle_bending = (Force_applied*6*(picked_diameter_axle/2))/I_axle;
    display(axle_bending)
    sigma_axle= sqrt(axle_bending^2 + 3*axle_shear^2);
    display(sigma_axle)
    FOS_axle = material.Sy / sigma_axle;
    
    if FOS_axle < 1.15
        disp('FOS is below minimum requirement!');
    else
        disp(['FOS is sufficient: ', num2str(FOS_axle)]);
    end
    

    
    
    % Shear and bending moment plot
    syms x w0
    
    % --- Distributed Load Definitions ---
    
    w_rect = w0;   % constant from 0 to 12
    
    % Triangle shape on top
    w_tri1 = (w0/4)*x;                % 0 ≤ x < 4
    w_tri2 = 0;                       % 4 ≤ x < 8
    w_tri3 = (w0/4)*(12 - x);  
    % 8 ≤ x ≤ 12
    w1 = -(w_rect + w_tri1);
    w2 = -(w_rect + w_tri2);
    w3 = -(w_rect + w_tri3);                 
    
    % --- Shear Force (from left to right, left is at reaction, right is x = 12 or end of axle) ---
    V0 = 16*-w0;
    V1 = V0 - int(w1, x, 0, x);              % Shear in Region 1
    V1_at_4 = subs(V1, x, 4);
    V2 = V1_at_4 - int(w2, x, 4, x);         % Shear in Region 2
    V2_at_8 = subs(V2, x, 8);
    V3 = V2_at_8 - int(w3, x, 8, x);         % Shear in Region 3
    
    % --- Bending Moment Integration ---
    M1 = int(V1, x, 0, x);                   % Moment in Region 1
    M1_at_4 = subs(M1, x, 4);
    M2 = M1_at_4 + int(V2, x, 4, x);         % Moment in Region 2
    M2_at_8 = subs(M2, x, 8);
    M3 = M2_at_8 + int(V3, x, 8, x);         % Moment in Region 3
   
    
    % calculate load intensity w0, used F_1 because it is greater
    w0_val = Force_applied / 16;
    
    V1f = matlabFunction(subs(V1, w0, w0_val), 'Vars', x);
    V2f = matlabFunction(subs(V2, w0, w0_val), 'Vars', x);
    V3f = matlabFunction(subs(V3, w0, w0_val), 'Vars', x);
    
    M1f = matlabFunction(subs(M1, w0, w0_val), 'Vars', x);
    M2f = matlabFunction(subs(M2, w0, w0_val), 'Vars', x);
    M3f = matlabFunction(subs(M3, w0, w0_val), 'Vars', x);
    
    % --- PLOT 1: Shear Force ---
    figure
    fplot(@(x) V1f(x), [0 4], 'LineWidth', 2); hold on
    fplot(@(x) V2f(x), [4 8], 'LineWidth', 2);
    fplot(@(x) V3f(x), [8 12], 'LineWidth', 2);
    xlabel('x (in)'), ylabel('Shear V(x) [lbf]')
    title('Shear Force Diagram (Axle)')
    grid on; legend(' 0 to 4 (in)',' 4 to 8 (in)',' 8 to 12 (in)', location='Southeast');
    
    % --- PLOT 2: Bending Moment ---
    figure
    fplot(@(x) M1f(x), [0 4], 'LineWidth', 2); hold on
    fplot(@(x) M2f(x), [4 8], 'LineWidth', 2);
    fplot(@(x) M3f(x), [8 12], 'LineWidth', 2);
    xlabel('x (in)'), ylabel('Bending Moment M(x) [in-lbf]')
    title('Bending Moment Diagram (Axle)')
    grid on; legend(' 0 to 4 (in)',' 4 to 8 (in)',' 8 to 12 (in)',location='Northeast');


    axle_results = struct(...
        'Suspension_Vertical_Travel', vertical_sus_travel,...
        'MaxForce', Force_applied,...
        'MinForce', fmin,...
        'FOSAxle', FOS_axle,...
        'w0', w0_calc...
        );

end

%% Bearing Support Analysis

function bearing_support_results = bearingsupportAnalysis(material, Dlug, Rlug, Wlug, Force)
    % Bearing Support Analysis for a Lug
    % Inputs:
    %   Dlug  - Diameter of the lug (inches) same as yyy
    %   Rlug  - Radius of the lug (inches) same as xxx
    %   tlug  - Thickness of the lug (inches) same as zzz
    %   Flug     - Applied Force (lbs)
    %   material - Material object
    %   Force - Force on axle (lbf)
    
    
    Flug=(151 / 130) * Force;
    Sut = material.Su;
    theta_axis = atand((3.5*Rlug)/2)/4.625; % Axis angle from vertical (degrees)
    min_FoS = 3.75; % Minimum Factor of Safety
    
    
    Ptheta_Po = 0.9999125874117 - 0.000129506604504392 * theta_axis - 0.000091754079254061 * theta_axis^2 + 6.94250194250276e-07 * theta_axis^3;

    % Compute R/D and W/D Ratios
    R_D = Rlug / Dlug;
    W_D = Wlug / Dlug;
    
    % Compute R/D for curve 
 
    Sbr_Sut_RD = (8 * (Rlug/Dlug) - 4) / (3 + 2 * (Rlug / Dlug)); % check with curve for data
    
    display(Sbr_Sut_RD)
    if W_D > 4.5
        Sbr_Sut = -1.0401 + 1.0637 * W_D - 0.02498 * W_D^2; % Curve #5
   elseif W_D > 3.5
        Sbr_Sut = -1.0569 + 1.0946 * W_D - 0.03999 * W_D^2; % Curve #4
   elseif W_D > 2.5
        Sbr_Sut = -1.0478 + 1.0994 * W_D - 0.0504 * W_D^2; % Curve #3
   elseif W_D > 1.5
       Sbr_Sut = -1.0513 + 1.1185 * W_D - 0.0649 * W_D^2; % Curve #2
   else
       Sbr_Sut = -1.1242 + 1.2626 * W_D - 0.1341 * W_D^2; % Curve #1
   end

    
    display(Sbr_Sut)
    
    % Compute Sbr
    S_br = Sbr_Sut * Sut;
    
    % Compute Reduced Bearing Strength with casting factor
    S_br_effective = 0.45 * S_br;

    % Adjust S_br for offset loading
    S_br_corrected = S_br_effective * Ptheta_Po;

    
    
    % Required Strengths
    S_br_required = S_br_corrected / min_FoS;
    S_ut_required = Sut / min_FoS;
    %S_sy_required = S_sy / FOS_min;

    % Solve for minimum required tlug from each failure mode
    t_bearing = (Flug) / (Dlug * S_br_required);
    t_net     = Flug / ((Wlug - Dlug) * S_ut_required);
    t_tear    = Flug / (2 * (Wlug - Dlug) * S_ut_required);
    
    % Choose the max tlug that satisfies all failure conditions
    tlug = max([t_bearing, t_net, t_tear]);
    fprintf('Minimum required lug thickness (in): %.4f\n', tlug);
      % Compute Bearing Stress
    sigma_bearing = Flug/ (tlug * Dlug);

    % Compute Net-Section Stress
    sigma_net = Flug/ ((Wlug - Dlug) * tlug);
    
    % Compute Tear-Out Stress
    sigma_tear = Flug/ (2 * (Wlug - Dlug) * tlug);

    %Check Bearing Failure   
    if sigma_bearing > S_br_required
        disp('FAILURE: Bearing failure detected (FOS < 3.75).');
    else
        disp('PASS: Bearing strength meets FOS requirement.');
    end
    
    % Check for Net-Section Failure
    if sigma_net > S_ut_required
        disp('FAILURE: Net-section failure detected (FOS < 3.75).');
    else
        disp('PASS: Net-section strength meets FOS requirement.');
    end
    
    % Check for Tear-Out Failure
    if sigma_tear > S_ut_required
        disp('FAILURE: Tear-out failure detected (FOS < 3.75).');
    else
        disp('PASS: Tear-out strength meets FOS requirement.');
    end


    %dont think i need this
    % Check for Shear-Out Failure
    %if sigma_shear > S_sy_required
       % disp('FAILURE: Shear-out failure detected (FOS < 3.75).');
    %else
    %    disp('PASS: Shear-out strength meets FOS requirement.');
    % end
        
    FOS_bearing = S_br_corrected / sigma_bearing;
    FOS_net = Sut / sigma_net;
    FOS_tear = Sut / sigma_tear;
  
    

    % Bolt Grade from table 8-9
    bolt_grade = 1 ; % Change to 8 for Grade 8 bolts
    
    if bolt_grade == 5
        Sy_bolt = 92000; % psi, Yield Strength for Grade 5
        S_proof = 85000; % psi, Proof Strength for Grade 5
    elseif bolt_grade == 8
        Sy_bolt = 130000; % psi, Yield Strength for Grade 8
        S_proof = 120000; % psi, Proof Strength for Grade 8
    elseif bolt_grade ==1
        Sy_bolt =60000;
        S_proof = 33000;
    else
        error('Invalid bolt grade choose 1,5,8');
    end
  







    % Base Plate Stress Analysis

    % Base Plate, Washer and Bolt Geometry 
    
    d_bolt = 0.25; % Nominal bolt diameter (in)
    A_t = 0.0318; % Tensile-stress area (in²) for 1/4"-20 UNC TABLE 8-2
    %A_r = 0.0269; % Minor diameter area (in²) for 1/4"-20 UNC Table 8-2
    A_d = (pi/4)*d_bolt^2;
    t_base_lug = 0.375;
    t_plate = 0.4375; % Base plate thickness (in)
    E_bolt = 30e6; % psi, Steel modulus of elasticity
    E_plate = 10.3e6; % psi, Aluminum modulus of elasticity
    Wbolt = 7/16; %using this as D for the kbolts
    Wnut = Wbolt;
    di_washer = 0.26; %in NA1149 washer no 12, 0432
    do_washer = 0.47; % Outer diameter of washer (in) from table
    t_washer=0.032;
    A_washer = (pi / 4) * (do_washer^2-di_washer^2); % Contact area under washer

    F_proof = S_proof * A_t;

    F_preload = 0.75 * F_proof; % Bolt preload force
    % Reaction forces at the bolt locations
    F_right_bolt = (3.35/5)*Flug;
    F_left_bolt = Flug-F_right_bolt;
   
    display(F_right_bolt)
    display(F_left_bolt)
    % Bolt/fastener Stiffness 

    l = 2*t_washer + t_plate  + t_base_lug; %all material between face of nut and face of bolt 0.8765
    H = 7/32; %nut, table A28
    %Lneeded greater than l + H = 0.7515
    L = 1.25; %Table A17 closest to value
    %procedure from table 8-7
    Lt= 2*d_bolt + 0.25;
    l_d = L-Lt;
    l_t = l-l_d;
    stiffness_bolt = (A_t *A_d * E_bolt) / (A_d*l_t + A_t*l_d);
    display(stiffness_bolt)
    
    %tension joint stuff

    P = Force/2;

    k_boltm = (pi*E_plate*0.5774*d_bolt)/log(((1.155*(t_base_lug)+Wbolt-0.25)*(Wbolt+0.25))/(((1.155*(t_base_lug)+Wbolt+0.25))*(Wbolt-0.25)));
    k_platem = (pi*E_plate*0.5774*d_bolt)/log(((1.155*(t_plate)+Wnut-0.25)*(Wnut+0.25))/(((1.155*(t_plate)+Wnut+0.25))*(Wnut-0.25)));
    display(k_platem)
    display(k_boltm)
    km=(1/k_platem + 1/k_boltm)^-1;
    display(km)
    C = k_boltm/(k_boltm+km);
       display(C)
    load_on_bolt = (1-C)*P - F_preload;
    nbolt = S_proof/load_on_bolt;
    display(nbolt);

    % Factor of Safety Calculations ref from 8-9
    %separation 

    P0= F_preload/(1-C);
    display(P0)
    FOS_separation = P0/P;
    
    %yelding
    FOS_yield = (S_proof*A_t) / (C*P + F_preload);

    %overload
    FOS_overload = (S_proof*A_t -F_preload)/(C*P);
   
    
    
    

     % Check Minimum FOS Requirement for bolt
    if FOS_yield < 1.15
        disp('FAILURE: Yield Factor of Safety is below 1.15.');
    else
        disp('PASS: Yield Factor of Safety is sufficient.');
    end
    
    if FOS_overload < 1.15
        disp('FAILURE: Overload Factor of Safety is below 1.15.');
    else
        disp('PASS: Overload Factor of Safety is sufficient.');
    end
    
    if FOS_separation < 1.15
        disp('FAILURE: Joint Separation Factor of Safety is below 1.15.');
    else
        disp('PASS: Joint Separation Factor of Safety is sufficient.');
    end


    % Display Results
   % fprintf('--- JOINT STIFFNESS & SAFETY FACTORS ---\n');
   % fprintf('Selected Bolt: 1/4"-20 UNC\n');
   % fprintf('Washer Outer Diameter: %.4f in\n', d_washer);
  %  fprintf('Joint Stiffness: %.2f lbf/in\n', k_joint);
    %fprintf('Yield FOS: %.2f\n', FOS_yield);
   % fprintf('Overload FOS: %.2f\n', FOS_overload);
   % fprintf('Thread Shear FOS: %.2f\n', FOS_thread);
   % fprintf('Joint Separation FOS: %.2f\n', FOS_separation);
    %fprintf('Bearing Stress Under Washer: %.2f psi\n', sigma_bearing_washer);
    
bearing_support_results = struct(...
    'Theta', theta_axis,...
    'Ptheta', Ptheta_Po,...
    'Flug', Flug,...
    'R_D_ratio', R_D, ...
    'W_D_ratio', W_D, ...
    'Sbr_Sut_ratio', Sbr_Sut, ...
    'Sbr_Sut_RD_check', Sbr_Sut_RD, ...
    'Sut', Sut, ...
    'S_br', S_br, ...
    'S_br_effective', S_br_effective, ...
    'S_br_corrected', S_br_corrected, ...
    'S_br_required', S_br_required, ...
    'sigma_bearing', sigma_bearing, ...
    'sigma_net', sigma_net, ...
    'sigma_tear', sigma_tear, ...
    'FOS_bearing', FOS_bearing, ...
    'FOS_net', FOS_net, ...
    'FOS_tear', FOS_tear, ...
    'F_proof', F_proof, ...
    'F_preload', F_preload, ...
    'k_bolt', k_boltm, ...
    'k_plate', k_platem, ...
    'FOS_yield', FOS_yield, ...
    'FOS_overload', FOS_overload, ...
    'loadbolt', load_on_bolt, ...
    'FOS_separation', FOS_separation ...
);

end

%% Final Display and Calls
fprintf('\n--- Final Summary ---\n');
%Torsion bar
Axle_Results = axleAnalysis(picked_diameter_axle, picked_diameter_o, picked_diameter_i, Steel_QT205C_Machined_4140);
Torsion_Bar_Results = torsionBarAnalysis(Steel_QT205C_Machined_4140, picked_diameter_o, picked_diameter_i, Axle_Results.MaxForce, Axle_Results.MinForce);
Spline_Results = splineAnalysis(Torsion_Bar_Results.Tmax,  Steel_QT205C_Machined_4140, picked_diameter_o);
Bearing_Support_Results=bearingsupportAnalysis(Cast_3300T6, Dl, Rl, Wl, Axle_Results.MaxForce);
Coupling_Results= coupling_Analysis(Axle_Results.MaxForce, Torsion_Bar_Results.Tmax, picked_diameter_o);



%% Uneeded

  %sqrt_a_torsion = 0.190 - 2.51*10^(-3) * Sutkpsi + 1.3510*10^(-5) * Sutkpsi^2 - 2.6710*10^(-8) * Sutkpsi^3;
    %display(sqrt_a_torsion)
    %q_shear = 1 / (1 + sqrt_a_torsion / sqrt(r));
    %Kfs = 1 + q_shear * (Kttor - 1);
    
    %sqrt_a_bending = 0.246 - 3.08*10^(-3) * Sutkpsi + 1.51*10^(-5) * Sutkpsi^2 - 2.67*10^(-8) * Sutkpsi^3;
    %q_bending = 1 / (1 + sqrt_a_bending / sqrt(r));

    %Kf_bending = 1+ q_bending*(Ktbend-1);


    
    %Shaft_bending_max = fmax*Lever;
    %Shaft_bending_min = fmin*Lever;
    %I_tbar= (pi/64)*(diameter_o^4 - diameter_i^4);
    
    %c = diameter_o/2;
    %sigma_bending_max = (Shaft_bending_max*c)/I_tbar;

    %sigma_bending_min = (Shaft_bending_min*c)/I_tbar;

    %sigma_bending_a = (abs(sigma_bending_max-sigma_bending_min))/2;
    %sigma_bending_m = (abs(sigma_bending_max+sigma_bending_min))/2;
    
    %term_a_bending = Kf_bending * sigma_bending_a;
    % no axial
    %term_a_torsion = Kfs * Tau_a;

    %term_m_bending = Kf_bending * sigma_bending_m;
    % no axial
    %term_m_torsion = Kfs * Tau_m;

    %sigma_a_eq = sqrt( ...
     %     (term_a_bending )^2+ ...
     %   3 * (term_a_torsion)^2 );
    %sigma_m_eq =sqrt( ...
     %    (term_m_bending )^2 + ...
     %   3 * (term_m_torsion)^2 );

     %Kts = 6.083-14.775*((10*r)/diameter_o)+18.25*((10*r)/diameter_o)^2;
    %Ktbend =2.2;
    %Kttor =1.47;