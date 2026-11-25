classdef Material

    properties 
        Sy
        Su
        G
        Hb
        Kf
    end


    methods
        %cons
        function obj = Material(Sy, Su, G, Hb, Kf) %psi
            if nargin > 0
                obj.Sy = Sy;
                obj.Su = Su;
                obj.G = G;
                obj.Hb = Hb;
                Obj.Kf = Kf;
            end
        end
        
     
        
       
    end
end