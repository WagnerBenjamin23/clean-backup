package clean.web.Business;

import clean.web.Model.DTO.PurchaseOrderDTO;
import clean.web.Model.PurchaseOrder;
import org.springframework.stereotype.Service;

@Service
public interface PurchaseOrderService {

    public PurchaseOrder createPurchaseOrder(PurchaseOrderDTO purchaseOrderDTO);
}
